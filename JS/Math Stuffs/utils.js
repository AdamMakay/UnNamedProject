// Small reusable functions used by different parts of the program.
export const showList = (items) => {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
};


export const formatNumber = (number) => Number(number.toFixed(3));


export const escapeHTML = (text) => {
  return String(text).replace(/[&<>"']/g, (character) => {
    const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return replacements[character];
  });
};
