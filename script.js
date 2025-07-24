document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const confirmEmail = document.getElementById('confirmEmail').value.trim();

    if (email !== confirmEmail) {
      alert('Email addresses do not match. Please check and try again.');
      return;
    }
  });
});
