// swiper

const swiper = new Swiper('.swiper', {
    slidesPerView: 3,
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        375: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1000: {
            slidesPerView: 3,
        },
    }
})


// tabs

const tabButtons = document.querySelectorAll('.tab-button')
const tabContents = document.querySelectorAll('.tab-content')

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const target = button.getAttribute('data-tab')

        tabButtons.forEach(tabButton => tabButton.classList.remove('tab-button--active'))

        tabContents.forEach(tabContent => tabContent.classList.remove('tab-content--active'))

        button.classList.add('tab-button--active')

        document.getElementById(target).classList.add('tab-content--active')
    })
})


// animation aos

AOS.init ({
    duration: 800,
    once: false,
})