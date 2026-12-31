// The three things blood-web can't do yet: read a canvas back as a file, open the share sheet of the
// system, with a file or a text, and notice that the end of the address has changed.

const cardFile = () => {
  // toBlob would answer too late: Safari only opens the share sheet while it handles the click.
  const text = atob(document.querySelector(".card").toDataURL("image/png").split(",")[1]);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
  return new File([bytes], "bloodhue.png", { type: "image/png" });
};

const save = (file) => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 40000);
};

const sample = new File([""], "bloodhue.png", { type: "image/png" });
document.documentElement.toggleAttribute("data-sends-files", !!navigator.canShare?.({ files: [sample] }));
document.documentElement.toggleAttribute("data-sends-text", !!navigator.share);

document.addEventListener("click", (event) => {
  const action = event.target.closest?.("[data-card]")?.dataset.card;
  if (!action) return;
  const file = cardFile();
  if (action === "save") return save(file);
  // Closing the share sheet is not a failure. Anything else is, and the image can still be saved.
  navigator.share({ files: [file] }).catch((error) => { if (error.name !== "AbortError") save(file); });
});

document.addEventListener("click", (event) => {
  const text = event.target.closest?.("[data-send]")?.dataset.send;
  if (!text) return;
  // If it doesn't work, its button goes away and copying takes its place.
  navigator.share({ text }).catch((error) => {
    if (error.name !== "AbortError") document.documentElement.removeAttribute("data-sends-text");
  });
});

// A link opened over another one in the same tab doesn't load the page again.
addEventListener("hashchange", () => { if (/^#(palette|daily$)/.test(location.hash)) location.reload(); });
