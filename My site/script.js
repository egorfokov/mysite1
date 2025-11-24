document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.slide');
  let index = 0;

  const nextBtn = document.querySelector('.carousel .next');
  const prevBtn = document.querySelector('.carousel .prev');
  const slidesContainer = document.querySelector('.slides');

  if (!slides.length || !nextBtn || !prevBtn || !slidesContainer) {
    console.error('Элементы карусели не найдены');
    return;
  }

  nextBtn.onclick = () => {
    index = (index + 1) % slides.length;
    update();
  };

  prevBtn.onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  };

  function update() {
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;
  }
});