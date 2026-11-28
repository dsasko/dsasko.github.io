// "Print CV" buttons open the browser's print dialog; the print stylesheet does the rest.
document.querySelectorAll<HTMLButtonElement>('[data-js="print"]').forEach((button) => {
  button.addEventListener('click', () => window.print());
});
