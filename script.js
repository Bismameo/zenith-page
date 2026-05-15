document.addEventListener('DOMContentLoaded', () => {
    console.log('Zenith Landing Page Loaded');

    // Theme Switching Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themes = ['light-theme', 'dark-theme', 'sage-theme'];
    let currentThemeIndex = 2; // Default to sage-theme (index 2)

    // Set initial theme based on class in HTML
    if (body.classList.contains('dark-theme')) currentThemeIndex = 1;
    else if (body.classList.contains('sage-theme')) currentThemeIndex = 2;
    else currentThemeIndex = 0;

    themeToggle.addEventListener('click', () => {
        // Remove current theme
        body.classList.remove(themes[currentThemeIndex]);
        
        // Cycle to next theme
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        
        // Add new theme
        const newTheme = themes[currentThemeIndex];
        if (newTheme !== 'light-theme') {
            body.classList.add(newTheme);
        }

        console.log(`Theme switched to: ${newTheme}`);
    });

    // Mobile Menu Logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
