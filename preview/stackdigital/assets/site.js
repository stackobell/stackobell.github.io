// stáckDIGITAL quick-site template: menu, gallery filters, lightbox. No libraries.
(function () {
    // Mobile menu: full-screen overlay
    var burger = document.querySelector('.hamburger');
    var menu = document.getElementById('mobile-menu');
    function setMenu(open) {
        menu.classList.toggle('open', open);
        burger.classList.toggle('active', open);
        document.body.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (burger && menu) {
        burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
        menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 860 && menu.classList.contains('open')) setMenu(false);
        });
    }

    // Gallery filters
    var chips = document.querySelectorAll('.gallery-filters .chip');
    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            var f = chip.dataset.filter;
            chips.forEach(function (c) {
                c.classList.toggle('active', c === chip);
                c.setAttribute('aria-pressed', c === chip);
            });
            document.querySelectorAll('.gallery-item').forEach(function (item) {
                item.hidden = !(f === 'all' || item.dataset.category === f);
            });
        });
    });

    // Lightbox
    var links = Array.prototype.slice.call(document.querySelectorAll('.lightbox-link'));
    if (!links.length) return;
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
        '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
        '<img alt=""><p></p>' +
        '<button class="lb-next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector('img'), cap = box.querySelector('p'), idx = 0, lastFocus = null;

    function visible() { return links.filter(function (l) { return !l.closest('.gallery-item').hidden; }); }
    function show(i) {
        var v = visible();
        idx = (i + v.length) % v.length;
        img.src = v[idx].getAttribute('href');
        img.alt = v[idx].querySelector('img').alt;
        cap.textContent = v[idx].dataset.caption || '';
    }
    function close() { box.classList.remove('open'); if (lastFocus) lastFocus.focus(); }

    links.forEach(function (l) {
        l.addEventListener('click', function (e) {
            e.preventDefault();
            lastFocus = l;
            show(visible().indexOf(l));
            box.classList.add('open');
            box.querySelector('.lb-close').focus();
        });
    });
    box.querySelector('.lb-close').onclick = close;
    box.querySelector('.lb-prev').onclick = function () { show(idx - 1); };
    box.querySelector('.lb-next').onclick = function () { show(idx + 1); };
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(idx - 1);
        if (e.key === 'ArrowRight') show(idx + 1);
    });
})();
