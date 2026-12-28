(function () {
    const root = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');

    function getEffectiveTheme() {
        const stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') return stored;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeBtn) {
            themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
            themeBtn.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
        }
    }

    applyTheme(getEffectiveTheme());

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', next);
            applyTheme(next);
        });
    }

    // Highlight active section in sticky navigation
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = navLinks
        .map(function (link) {
            return document.querySelector(link.getAttribute('href'));
        })
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const id = '#' + entry.target.id;
                        navLinks.forEach(function (link) {
                            link.classList.toggle('active', link.getAttribute('href') === id);
                        });
                    }
                });
            },
            { rootMargin: '-25% 0px -65% 0px' }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }
})();
