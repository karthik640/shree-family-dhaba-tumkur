const allDishes = document.querySelectorAll('.dish');
const allButtons = document.querySelectorAll('.filters button');
const dishLists = document.querySelectorAll('.dish-list');
const searchInput = document.getElementById('searchInput');
const notFound = document.getElementById('notFound');
const bannerRow = document.getElementById('bannerRow');

let currentFilter = 'all';
let searchText = '';

const bannerImages = {
  all: ["./images/frenchfries.jpeg", "./images/front1.jpg", "./images/front2.jpg", "./images/front3.jpg"],
  veg: ["./images/veg.jpg", "./images/veg1.jpg", "./images/veg2.jpg", "./images/veg3.jpg"],
  nonveg: ["./images/nonveg.jpeg", "./images/nonveg1.jpg", "./images/nonveg2.jpg", "./images/nonveg3.jpg"],
  natikoli: ["./images/natikoli.jpg", "./images/natikoli1.jpg", "./images/natikoli2.jpg", "./images/natikoli3.jpg"],
  beverage: ["./images/beverage.jpg", "./images/beverage1.jpg", "./images/beverage2.jpg", "./images/beverage3.jpg"],
  egg: ["./images/eggs.jpg", "./images/egg1.jpg", "./images/egg2.jpg", "./images/egg3.jpg"]
};

function showBanner(filter) {
  const list = bannerImages[filter] || bannerImages.all;
  bannerRow.innerHTML = '';
  list.forEach(function (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Shree Family Dhaba';
    img.addEventListener('error', function () {
      console.log('Image not found:', src);
    });
    bannerRow.appendChild(img);
  });
}

function getHeadingParts(list) {
  const parts = [];
  let el = list.previousElementSibling;
  while (el) {
    parts.push(el);
    if (el.tagName === 'H3') break;
    el = el.previousElementSibling;
  }
  return parts;
}

function applyFilters() {
  let visibleCount = 0;

  allDishes.forEach(function (dish) {
    const name = dish.querySelector('h4').textContent.toLowerCase();
    const types = dish.dataset.type.split(' ');
    const typeMatch = currentFilter === 'all' || types.includes(currentFilter);
    const searchMatch = name.includes(searchText);

    if (typeMatch && searchMatch) {
      dish.classList.remove('hidden');
      visibleCount++;
    } else {
      dish.classList.add('hidden');
    }
  });

  dishLists.forEach(function (list) {
    const visible = list.querySelectorAll('.dish:not(.hidden)');
    const parts = getHeadingParts(list);
    if (visible.length === 0) {
      list.classList.add('hidden');
      parts.forEach(function (p) { p.classList.add('hidden'); });
    } else {
      list.classList.remove('hidden');
      parts.forEach(function (p) { p.classList.remove('hidden'); });
    }
  });

  if (visibleCount === 0) {
    notFound.classList.remove('hidden');
  } else {
    notFound.classList.add('hidden');
  }
}

allButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    allButtons.forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    applyFilters();
    showBanner(currentFilter);
  });
});

searchInput.addEventListener('input', function () {
  searchText = searchInput.value.toLowerCase().trim();
  applyFilters();
});

showBanner('all');