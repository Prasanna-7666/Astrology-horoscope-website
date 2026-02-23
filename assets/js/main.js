/* 
======================================================
    ASTROVERSE - Main JavaScript
======================================================
*/

document.addEventListener('DOMContentLoaded', function () {

    // 1. Theme Toggle Logic
    const themeToggle = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
    const body = document.body;

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.classList.replace('bi-moon-fill', 'bi-sun-fill');
            }
        });
    }

    themeToggle.forEach(btn => {
        btn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');

            // Sync all toggle icons
            themeToggle.forEach(toggleBtn => {
                const icon = toggleBtn.querySelector('i');
                if (icon) {
                    if (isDark) {
                        icon.classList.replace('bi-moon-fill', 'bi-sun-fill');
                    } else {
                        icon.classList.replace('bi-sun-fill', 'bi-moon-fill');
                    }
                }
            });
        });
    });

    // 2. Active Link Highlighting
    const currentLocation = window.location.href;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        if (link.href === currentLocation) {
            link.classList.add('active');
        }
    });

    // 3. Back To Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Initialize Tooltips (Bootstrap)
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });
});
