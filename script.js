const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function () {
  const isDark = document.body.classList.toggle('dark');
  themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
});

const filterButtons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const type = button.dataset.filter;

    filterButtons.forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');

    cards.forEach(function (card) {
      const show = type === 'all' || card.dataset.type === type;
      card.classList.toggle('hidden', !show);
    });
  });
});

const copyBtn = document.getElementById('copyBtn');
const copyMsg = document.getElementById('copyMsg');

copyBtn.addEventListener('click', function () {
  const email = document.getElementById('email').textContent;
  navigator.clipboard.writeText(email)
    .then(function () { copyMsg.textContent = 'Email copied.'; })
    .catch(function () { copyMsg.textContent = 'Could not copy. Please select the email and copy it.'; });
});
