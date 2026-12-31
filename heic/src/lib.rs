//! Decodes HEIC photos for Bloodhue. Blood has no HEVC decoder yet, and of all browsers only Safari opens
//! these photos.
//!
//! It gives back the pixels already reduced, together with what the file says about their color. Turning
//! them into sRGB is up to `core/`. The answer is read by `core/heic.blood`, which describes it.

use heic_rs::context::Context;
use heic_rs::{DecodeOptions, Error, Nclx, PixelLayout, hevc};

/// `PHOTO_SIDE` in `core/photo.blood`. The photo is reduced here because a whole one takes up to 250 MB,
/// which the app would have to copy more than once.
const SIDE: u32 = 960;
/// Enough for the 48 MP of a phone and the 61 MP of a camera.
const MAX_PIXELS: u64 = 64_000_000;

const READY: u32 = 0;
const DAMAGED: u32 = 1;
const UNSUPPORTED: u32 = 2;
const TOO_LARGE: u32 = 3;

/// Room for a file of `len` bytes.
#[unsafe(no_mangle)]
pub extern "C" fn room(len: usize) -> *mut u8 {
    Box::leak(vec![0; len].into_boxed_slice()).as_mut_ptr()
}

/// Reads the file left in the `room` at `at`. The answer starts with its own length, in 4 bytes. Nothing is
/// freed: each photo uses a new copy of this program.
///
/// # Safety
/// `at` and `len` must be those of a call to `room`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn read_photo(at: *const u8, len: usize) -> *const u8 {
    let file = unsafe { std::slice::from_raw_parts(at, len) };
    let answer = photo(file).unwrap_or_else(|error| head(status(&error), 0, 0, (0, 0), &[]));
    let mut out = (answer.len() as u32).to_le_bytes().to_vec();
    out.extend(answer);
    Box::leak(out.into_boxed_slice()).as_ptr()
}

fn status(error: &Error) -> u32 {
    match error {
        Error::Unsupported(_) => UNSUPPORTED,
        Error::PixelLimit { .. } => TOO_LARGE,
        _ => DAMAGED,
    }
}

fn head(status: u32, w: u32, h: u32, (primaries, transfer): (u32, u32), icc: &[u8]) -> Vec<u8> {
    let mut out = b"BHPX".to_vec();
    for n in [status, w, h, primaries, transfer, icc.len() as u32] {
        out.extend(n.to_le_bytes());
    }
    out.extend(icc);
    out
}

fn photo(file: &[u8]) -> Result<Vec<u8>, Error> {
    let about = Context::open(file)?;
    let primary = about.meta.primary;
    let icc = about.declared_icc(primary)?.unwrap_or_default();
    let color = declared_color(&about, primary)?;
    let options = DecodeOptions {
        layout: PixelLayout::Rgba8,
        max_pixels: Some(MAX_PIXELS),
        ..DecodeOptions::default()
    };
    let full = heic_rs::decode(file, &options)?;
    let (w, h, pixels) = shrink(&full.data, full.width, full.height, SIDE);
    let mut out = head(READY, w, h, color, icc);
    out.extend(pixels);
    Ok(out)
}

/// The primaries and the transfer curve, as the codes of ITU-T H.273. 2 means that the file says nothing.
fn declared_color(about: &Context, item: u32) -> Result<(u32, u32), Error> {
    if let Some(color) = about.declared_nclx(item)? {
        return Ok((color.primaries.into(), color.transfer.into()));
    }
    // Then it may be inside the picture, or inside the first of the tiles that make it up.
    let coded = about.grid(item)?.and_then(|(_, tiles)| tiles.first().copied()).unwrap_or(item);
    let Some(config) = about.props(coded)?.hvcc else { return Ok((2, 2)) };
    let signal = hevc::video_signal(&config.parameter_sets())?.map(Nclx::from);
    Ok(signal.map_or((2, 2), |color| (color.primaries.into(), color.transfer.into())))
}

/// The same reduction as `shrink` in `core/photo.blood`: it averages light and not sRGB values, which would
/// darken fine detail.
fn shrink(rgba: &[u8], w: u32, h: u32, limit: u32) -> (u32, u32, Vec<u8>) {
    let side = w.max(h);
    if side <= limit {
        return (w, h, rgba.to_vec());
    }
    let scaled = |n: u32| ((f64::from(n) * f64::from(limit) / f64::from(side)).round() as usize).max(1);
    let (out_w, out_h) = (scaled(w), scaled(h));
    let (w, h) = (w as usize, h as usize);
    let light: Vec<f64> = (0..=255u8).map(|v| to_linear(f64::from(v) / 255.0)).collect();
    let mut out = Vec::with_capacity(out_w * out_h * 4);
    for y in 0..out_h {
        let rows = span(y, h, out_h);
        for x in 0..out_w {
            let columns = span(x, w, out_w);
            let (mut sum, mut alpha) = ([0.0; 3], 0.0);
            for row in rows.clone() {
                for pixel in rgba[(row * w + columns.start) * 4..(row * w + columns.end) * 4].chunks_exact(4) {
                    let a = f64::from(pixel[3]);
                    for (total, value) in sum.iter_mut().zip(pixel) {
                        *total += light[usize::from(*value)] * a;
                    }
                    alpha += a;
                }
            }
            let weight = if alpha > 0.0 { alpha } else { 1.0 };
            out.extend(sum.map(|total| (to_srgb(total / weight) * 255.0).round() as u8));
            out.push((alpha / (rows.len() * columns.len()) as f64).round() as u8);
        }
    }
    (out_w as u32, out_h as u32, out)
}

/// The pixels of the original that end up in one of the copy.
fn span(at: usize, from: usize, to: usize) -> std::ops::Range<usize> {
    let start = at * from / to;
    start..((at + 1) * from / to).max(start + 1)
}

fn to_linear(v: f64) -> f64 {
    if v <= 0.04045 { v / 12.92 } else { ((v + 0.055) / 1.055).powf(2.4) }
}

fn to_srgb(v: f64) -> f64 {
    if v <= 0.0031308 { v * 12.92 } else { 1.055 * v.powf(1.0 / 2.4) - 0.055 }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn black_and_white_average_as_light() {
        let rgba: Vec<u8> = (0..16u8)
            .flat_map(|i| {
                let v = if (i + i / 4) % 2 == 0 { 255 } else { 0 };
                [v, v, v, 255]
            })
            .collect();
        let (w, h, out) = shrink(&rgba, 4, 4, 2);
        assert_eq!((w, h), (2, 2));
        // Half the light is 188 in sRGB. Averaging the numbers would give 128.
        assert_eq!(out, [188, 188, 188, 255].repeat(4));
    }

    #[test]
    fn a_small_photo_keeps_its_pixels_and_a_long_one_keeps_a_row() {
        let rgba = [10, 20, 30, 255].repeat(6);
        assert_eq!(shrink(&rgba, 3, 2, 960), (3, 2, rgba.clone()));
        let line = [90, 90, 90, 255].repeat(3000);
        assert_eq!(shrink(&line, 3000, 1, 960), (960, 1, [90, 90, 90, 255].repeat(960)));
    }

    #[test]
    fn a_file_that_is_not_heic_gives_an_answer_too() {
        let file = b"not a photo".to_vec();
        let answer = unsafe { std::slice::from_raw_parts(read_photo(file.as_ptr(), file.len()), 32) };
        assert_eq!(&answer[..8], b"\x1c\0\0\0BHPX");
        assert_eq!(answer[8], DAMAGED as u8);
    }
}
