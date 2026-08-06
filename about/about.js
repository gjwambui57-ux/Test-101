document.addEventListener('DOMContentLoaded', () => {
  const founders = document.querySelectorAll('.founder');

  founders.forEach(founder => {
    founder.addEventListener('click', () => {
      founder.classList.toggle('is-flipped');
    });
  });
});