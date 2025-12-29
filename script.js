document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('noscroll'); // чтобы страница не скроллилась
    });

    // закрываем меню при клике на ссылку
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('noscroll');
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('noscroll');
    });

    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('noscroll');
        });
    });

    /* ===== КАРУСЕЛИ В КАРТОЧКАХ ДОСТОПРИМЕЧАТЕЛЬНОСТЕЙ ===== */

    const sliders = document.querySelectorAll('.sight-card__slider');
    const interval = 3500; // время между сменой фото (мс)

    sliders.forEach(slider => {
        const images = slider.querySelectorAll('.sight-card__image');
        const dots = slider.parentElement.querySelectorAll('.dot');
        let current = 0;

        function showSlide(index) {
            images.forEach((img, i) => {
                img.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            current = index;
        }

        // авто‑прокрутка
        let timer = setInterval(() => {
            let next = (current + 1) % images.length;
            showSlide(next);
        }, interval);

        // по клику на точки
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = Number(dot.dataset.index);
                showSlide(index);
                clearInterval(timer);
                timer = setInterval(() => {
                    let next = (current + 1) % images.length;
                    showSlide(next);
                }, interval);
            });
        });

        showSlide(0);
    });
});