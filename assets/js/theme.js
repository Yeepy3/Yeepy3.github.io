// Theme: saved choice wins; otherwise follow the system setting.
(function () {
    var KEY = 'theme';
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var root = document.documentElement;

    function saved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function apply(theme) {
        root.setAttribute('data-theme', theme);
        var icon = document.getElementById('theme-toggle-icon');
        if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        var btn = document.getElementById('theme-toggle');
        if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }

    apply(saved() || (media.matches ? 'dark' : 'light'));

    media.addEventListener && media.addEventListener('change', function (e) {
        if (!saved()) apply(e.matches ? 'dark' : 'light');
    });

    document.addEventListener('DOMContentLoaded', function () {
        apply(root.getAttribute('data-theme'));
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(KEY, next); } catch (e) {}
            apply(next);
        });
    });
})();
