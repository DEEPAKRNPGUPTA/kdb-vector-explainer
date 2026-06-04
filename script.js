const steps = document.querySelectorAll('.flow-step');
steps.forEach((step) => {
  step.addEventListener('mouseenter', () => step.classList.add('active'));
  step.addEventListener('mouseleave', () => step.classList.remove('active'));
});
