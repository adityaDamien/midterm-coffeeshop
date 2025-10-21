let items = [
  { name: 'Blue Dream', thc: 18, price: 10 },
  { name: 'Sour Diesel', thc: 22, price: 12 },
  { name: 'Pineapple Express', thc: 20, price: 11 },
  { name: 'OG Kush', thc: 32, price: 18 },
  { name: 'Purple Dragon Huba Buba BubbleGum', thc: 29, price: 15 },
  { name: 'Mauie Wowie', thc: 27, price: 13 }
];

function showItems() {
  const oldMenu = document.querySelector('.menu');
  const newMenu = document.createElement('div');
  newMenu.className = 'menu';

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item !== null) {
      const div = document.createElement('div');
      div.textContent = item.name + ' - ' + item.thc + '% - $' + item.price;

      const edit = document.createElement('button');
      edit.textContent = 'Edit';
      edit.onclick = function () {
        const newName = prompt('Name:', item.name);
        const newThc = prompt('THC %:', item.thc);
        const newPrice = prompt('Price:', item.price);
        if (newName && newThc && newPrice) {
          items[i] = { name: newName, thc: newThc, price: newPrice };
          showItems();
        }
      };

      const del = document.createElement('button');
      del.textContent = 'Delete';
      del.onclick = function () {
        items[i] = null;
        showItems();
      };

      div.appendChild(edit);
      div.appendChild(del);
      newMenu.appendChild(div);
    }
  }

  oldMenu.replaceWith(newMenu);
}

document.querySelector('.add').onclick = function () {
  const name = document.querySelector('.name').value;
  const thc = document.querySelector('.thc').value;
  const price = document.querySelector('.price').value;

  if (name && thc && price) {
    items.push({ name, thc, price });
    showItems();
    document.querySelector('.name').value = '';
    document.querySelector('.thc').value = '';
    document.querySelector('.price').value = '';
  }
};

showItems();
