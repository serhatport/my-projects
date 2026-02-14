document.addEventListener('DOMContentLoaded', () => {
    
    // Mobil Menü İşlemleri
    const burger = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Menüyü Aç/Kapa
        nav.classList.toggle('nav-active');

        // Burger ikonunu değiştir (Opsiyonel animasyon için)
        burger.classList.toggle('toggle');
    });

    // Menü linkine tıklanınca menüyü kapat
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(nav.classList.contains('nav-active')){
                nav.classList.remove('nav-active');
            }
        });
    });

    // Smooth Scrolling (Yumuşak Kaydırma)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Navbar yüksekliği kadar pay bırak
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar Scroll Efekti (Aşağı inince gölge ekle)
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
        } else {
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
    });

});