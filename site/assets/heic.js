// Decodes HEIC photos, which Blood and most browsers can't do yet. The app marks the page when the chosen
// file is one of them. This leaves the answer of heic/ in another field, and the app opens it like any
// other photo. The decoder is only loaded when the first one arrives.

const MARK = "data-heic";
const page = document.documentElement;
let chosen;

const decode = async (file) => {
  const program = await fetch(document.getElementById("heic").textContent).then((r) => r.ok ? r.arrayBuffer() : null).catch(() => null);
  if (!program) return failed(4);
  try {
    // A new copy each time, because WebAssembly never gives memory back.
    const { memory, room, read_photo } = (await WebAssembly.instantiate(program)).instance.exports;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const at = room(bytes.length);
    new Uint8Array(memory.buffer).set(bytes, at);
    const answer = read_photo(at, bytes.length);
    const length = new DataView(memory.buffer).getUint32(answer, true);
    return new Uint8Array(memory.buffer, answer + 4, length);
  } catch {
    return failed(1);
  }
};

// The answers that heic/ can't give by itself. The codes are in core/heic.blood.
const failed = (status) => {
  const answer = new Uint8Array(28);
  answer.set([66, 72, 80, 88, status]);
  return answer;
};

const answer = async (file) => {
  const pixels = await decode(file);
  // Another photo was chosen in the meantime.
  if (file !== chosen) return;
  const files = new DataTransfer();
  files.items.add(new File([pixels], file.name));
  const field = document.querySelector(".decoded");
  field.files = files.files;
  field.dispatchEvent(new Event("change", { bubbles: true }));
};

// The fields for the photo to work with and for the one to copy a style from.
const isPicker = (element) => element.matches?.(".pick__input, .source__input");

addEventListener("change", ({ target }) => { if (isPicker(target)) chosen = target.files[0]; }, true);

// Without this, choosing the same photo again after a failure would do nothing.
addEventListener("click", ({ target }) => { if (isPicker(target)) target.value = ""; }, true);

new MutationObserver(() => {
  if (!page.hasAttribute(MARK)) return;
  page.removeAttribute(MARK);
  if (chosen) answer(chosen);
}).observe(page, { attributeFilter: [MARK] });
