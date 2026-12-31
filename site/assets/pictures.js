// The app asks the website for each picture of the Learn screen when its page opens. The single file has no
// website to ask, so it carries the pictures, and this answers with them.

const network = window.fetch;

window.fetch = (address, options) => {
  const picture = document.querySelector(`script[data-picture="${address}"]`);
  return picture ? network(`data:image/webp;base64,${picture.textContent}`) : network(address, options);
};
