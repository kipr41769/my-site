const SHOP_EMAIL = 'contact@exemple.fr'; // замените на почту магазина

const cart = [];
const cartList = document.querySelector('#cart-list');
const cartTotal = document.querySelector('#cart-total');
const cartCount = document.querySelector('#cart-count');
const cartEmpty = document.querySelector('#cart-empty');
const orderLink = document.querySelector('#order-link');

function formatPrice(value) {
  return value.toFixed(2).replace('.', ',');
}

function renderCart() {
  cartList.textContent = '';
  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price;

    const li = document.createElement('li');
    li.textContent = item.name + ' — ' + formatPrice(item.price) + ' € ';

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'link-btn';
    remove.textContent = 'Retirer';
    remove.addEventListener('click', function () {
      cart.splice(index, 1);
      renderCart();
    });

    li.append(remove);
    cartList.append(li);
  });

  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = cart.length;
  cartEmpty.style.display = cart.length ? 'none' : 'block';

  if (cart.length === 0) {
    orderLink.href = '#';
    orderLink.classList.add('disabled');
    return;
  }

  const lines = cart.map(function (item) {
    return '- ' + item.name + ' (' + formatPrice(item.price) + ' €)';
  });
  const body =
    'Bonjour,\n\nJe souhaite commander :\n' +
    lines.join('\n') +
    '\n\nTotal : ' + formatPrice(total) + ' €' +
    '\n\nNom :\nHeure de retrait :';

  orderLink.href =
    'mailto:' + SHOP_EMAIL +
    '?subject=' + encodeURIComponent('Nouvelle commande') +
    '&body=' + encodeURIComponent(body);
  orderLink.classList.remove('disabled');
}

document.querySelectorAll('.add-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    cart.push({
      name: button.dataset.name,
      price: Number(button.dataset.price)
    });
    renderCart();
  });
});

renderCart();

const dialog = document.querySelector('#login-dialog');
const loginMsg = document.querySelector('#login-msg');

document.querySelector('#open-login').addEventListener('click', function () {
  loginMsg.textContent = '';
  dialog.showModal();
});

document.querySelector('#close-login').addEventListener('click', function () {
  dialog.close();
});

document.querySelector('#login-form').addEventListener('submit', function (event) {
  event.preventDefault();
  loginMsg.textContent = "Démo : la connexion n'est pas encore reliée à un serveur.";
});