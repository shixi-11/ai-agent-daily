// Issue pages are static, so the copyright year is written at build time and moved
// forward here with the reader's calendar. It never goes back if their clock is wrong.
const currentYear = new Date().getFullYear();
document.querySelectorAll('[data-current-year]').forEach((node) => {
  if (currentYear > Number(node.textContent)) node.textContent = String(currentYear);
});
