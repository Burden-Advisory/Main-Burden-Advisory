/* Contact form enhancement */
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
});

function handleFormSubmit(e) {
  e.preventDefault();

  const form = this;
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  // Disable button and show loading state
  button.disabled = true;
  button.textContent = 'Sending...';

  // Submit to Formspree
  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      // Success
      button.textContent = '✓ Message sent!';
      button.style.backgroundColor = 'var(--color-accent-600)';
      form.style.opacity = '0.6';

      // Show success message
      const successMsg = document.createElement('div');
      successMsg.className = 'form-success';
      successMsg.textContent = 'Thanks! I\'ll be in touch within one business day.';
      form.parentNode.insertBefore(successMsg, form);

      // Reset form after 2 seconds
      setTimeout(() => {
        form.reset();
        button.disabled = false;
        button.textContent = originalText;
        button.style.backgroundColor = '';
        form.style.opacity = '1';
        successMsg.remove();
      }, 2000);
    } else {
      throw new Error('Form submission failed');
    }
  })
  .catch(error => {
    // Error
    button.textContent = '✗ Error - try again';
    button.style.backgroundColor = '#c73e1d';

    setTimeout(() => {
      button.disabled = false;
      button.textContent = originalText;
      button.style.backgroundColor = '';
    }, 2000);
  });
}
