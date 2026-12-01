const form = document.querySelector('#review-form');
const list = document.querySelector('#review-list');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const text = document.querySelector('#text').value.trim();
  if (!name || !text) return;

  const review = document.createElement('div');
  review.className = 'review';

  const title = document.createElement('strong');
  title.textContent = name;

  const body = document.createElement('p');
  body.textContent = text;

  review.append(title, body);
  list.prepend(review);

  form.reset();
});