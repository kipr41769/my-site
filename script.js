const button = document.querySelector('#btn');
const message = document.querySelector('#message');

let count = 0;

button.addEventListener('click', function () {
  count = count + 1;
  message.textContent = 'Ты нажал кнопку ' + count + ' раз';
});