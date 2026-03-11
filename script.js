let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  document.querySelector('.cart').textContent = `🛒 Cart (${cart.length})`;
}

function toggleCart() {
  const modal = document.getElementById('cartModal');
  const itemsList = document.getElementById('cartItems');
  const totalDisplay = document.getElementById('cartTotal');

  itemsList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `${item.name} <span>₹${item.price}</span>`;
    itemsList.appendChild(li);
  });
  totalDisplay.textContent = total;
  modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

window.onclick = function(event) {
  const modal = document.getElementById('cartModal');
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};

function filterFruits() {
  let input = document.getElementById('search').value.toLowerCase();
  let products = document.getElementById('productGrid').getElementsByClassName('product');
  Array.from(products).forEach(prod => {
    let name = prod.getElementsByTagName('h3')[0].textContent.toLowerCase();
    prod.style.display = name.includes(input) ? '' : 'none';
  });
}


