// Stamps the printed CV with the date it was generated.
const formatted = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

document.querySelectorAll<HTMLElement>('[data-js="generated-on"]').forEach((el) => {
  el.textContent = formatted;
});
