// Entry point for webpack
require('../styles/main.css');

// Simple DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
  console.log('Revontuli Escape Room website loaded.');

  // FAQ Accordion Functionality
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      const isOpen = answer.style.display === 'block';

      // Close all FAQs
      document.querySelectorAll('.faq-answer').forEach(ans => {
        ans.style.display = 'none';
      });

      // Open clicked FAQ if it wasn't open
      if (!isOpen) {
        answer.style.display = 'block';
      }
    });
  });
});