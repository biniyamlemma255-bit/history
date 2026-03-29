document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const modeIcon = themeToggle.querySelector('.mode-icon');

    // Check for saved user preference
    const savedMode = localStorage.getItem('theme');
    if (savedMode === 'dark-mode') {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        modeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            modeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            modeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light-mode');
        }
    });

    // 2. Accordion Logic
    const accordionBtns = document.querySelectorAll('.accordion-btn');

    accordionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Toggle active class for the chevron rotation
            this.classList.toggle('active');

            // Toggle the content visibility
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

    // 3. Open first section by default
    if (accordionBtns.length > 0) {
        accordionBtns[0].click();
    }

    // 4. Smooth Scrolling for Navigation
    document.querySelectorAll('.nav-item').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            // If it's an accordion section, make sure it's open
            const accordionContent = targetElement.querySelector('.accordion-content');
            const accordionBtn = targetElement.querySelector('.accordion-btn');
            
            if (accordionContent && accordionContent.style.display !== "block") {
                accordionBtn.click();
            }

            window.scrollTo({
                top: targetElement.offsetTop - 70, // Offset for sticky nav
                behavior: 'smooth'
            });
        });
    });
});