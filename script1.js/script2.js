const galleryButtons = document.querySelectorAll('.filters button');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    galleryButtons.forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');

    const filter = button.dataset.filter;
    galleryItems.forEach(function (item) {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});