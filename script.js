const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Tambahkan logic CSS untuk .active di file style.css jika ingin menu slide-down
});

// Efek Sticky Navbar saat di-scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#020617';
        navbar.style.padding = '1rem 10%';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.9)';
        navbar.style.padding = '1.5rem 10%';
    }
});