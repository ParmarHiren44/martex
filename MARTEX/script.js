
// const toggle = document.querySelector(".menu-toggle");
// const navbar = document.querySelector(".MARTEX-NAVBAR");

// toggle.addEventListener("click", () => {
// navbar.classList.toggle("active");
// });

// let slider = document.getElementById("slider")

// let index = 0

// function move(i){

// index = i

// slider.style.transform = "translateX(-" + (i*1050) + "px)"

// }

// setInterval(function(){

// index++

// if(index > 2){
// index = 0
// }

// move(index)

// },7000)

    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });






    