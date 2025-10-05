const swiper = new Swiper('.slider-container', {
  loop: true,
  spaceBetween: 25,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  slidesPerView: 1,
  spaceBetween: 30,


//   Responsive breakpoints
breakpoints: {
    0: {
        slidesPerView: 1
    },
    768:{
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
  }
});
