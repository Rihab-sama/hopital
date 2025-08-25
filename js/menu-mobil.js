document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.hamburger');
    var menu = document.querySelector('.nav-menu');
    if (!btn || !menu) return;

    function closeMenu() {
        btn.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        menu.classList.remove('active');
    }

    btn.addEventListener('click', function () {
        var isOpen = btn.classList.toggle('active');
        btn.setAttribute('aria-expanded', String(isOpen));
        menu.classList.toggle('active');
    });

    menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) closeMenu();
    });
});
