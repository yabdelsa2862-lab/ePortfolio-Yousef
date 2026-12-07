// Yousef Abdelsalam — portfolio script
// Icons (lucide paths, ISC license), theme, mobile menu, toasts.

(function () {
    'use strict';

    // ── Icons ──────────────────────────────────────────────────────────
    const ICONS = {
        'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
        'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
        'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
        'play': '<path d="M6 3l14 9-14 9V3z"/>',
        'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
        'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        'menu': '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        'chevron-left': '<path d="m15 18-6-6 6-6"/>',
        'chevron-right': '<path d="m9 18 6-6-6-6"/>',
        'chevron-down': '<path d="m6 9 6 6 6-6"/>',
        'github': '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
        'instagram': '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
        'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
        'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
        'discord': '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>',
        'check': '<path d="M20 6 9 17l-5-5"/>',
        'file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
        'maximize': '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
        'rotate': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
    };

    function iconSvg(name) {
        const body = ICONS[name];
        if (!body) return '';
        return '<svg class="icon icon-' + name + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + '</svg>';
    }

    function renderIcons(root) {
        (root || document).querySelectorAll('i[data-icon]').forEach(function (el) {
            if (el.firstChild) return;
            el.innerHTML = iconSvg(el.getAttribute('data-icon'));
            el.setAttribute('aria-hidden', 'true');
        });
    }

    window.portfolioIcon = iconSvg;

    // ── Theme ──────────────────────────────────────────────────────────
    const root = document.documentElement;
    const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function currentTheme() {
        const set = root.getAttribute('data-theme');
        if (set === 'light' || set === 'dark') return set;
        return darkQuery && darkQuery.matches ? 'dark' : 'light';
    }

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) { /* storage unavailable */ }
        updateToggleLabel();
        document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
    }

    function updateToggleLabel() {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        const next = currentTheme() === 'dark' ? 'light' : 'dark';
        btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
        btn.setAttribute('title', 'Switch to ' + next + ' theme');
    }

    if (darkQuery && darkQuery.addEventListener) {
        darkQuery.addEventListener('change', function () {
            updateToggleLabel();
            document.dispatchEvent(new CustomEvent('themechange', { detail: currentTheme() }));
        });
    }

    window.portfolioTheme = currentTheme;

    // ── Toasts ─────────────────────────────────────────────────────────
    function showToast(message, icon) {
        let stack = document.querySelector('.toast-stack');
        if (!stack) {
            stack = document.createElement('div');
            stack.className = 'toast-stack';
            stack.setAttribute('role', 'status');
            stack.setAttribute('aria-live', 'polite');
            document.body.appendChild(stack);
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = iconSvg(icon || 'check');
        const span = document.createElement('span');
        span.textContent = message;
        toast.appendChild(span);
        stack.appendChild(toast);
        setTimeout(function () {
            toast.classList.add('is-leaving');
            setTimeout(function () { toast.remove(); }, 220);
        }, 3200);
    }

    window.showToast = showToast;

    window.copyPhone = function () {
        const phone = '+1 (905) 865 1777';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(phone)
                .then(function () { showToast('Phone number copied', 'check'); })
                .catch(function () { showToast(phone, 'phone'); });
        } else {
            showToast(phone, 'phone');
        }
    };

    window.handleDownload = function (e, filename) {
        showToast('Downloading ' + filename, 'download');
    };

    // ── Boot ───────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', function () {
        renderIcons();
        updateToggleLabel();

        // Current page in the nav
        const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        document.querySelectorAll('.nav a').forEach(function (link) {
            const target = (link.getAttribute('href') || '').replace('./', '').toLowerCase();
            if (target === here) link.setAttribute('aria-current', 'page');
        });

        // Theme toggle
        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', function () {
                setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
            });
        }

        // Mobile menu
        const header = document.querySelector('.site-header');
        const navToggle = document.getElementById('nav-toggle');
        if (header && navToggle) {
            navToggle.addEventListener('click', function () {
                const open = header.classList.toggle('is-open');
                navToggle.setAttribute('aria-expanded', String(open));
                navToggle.innerHTML = iconSvg(open ? 'x' : 'menu');
            });
        }
    });
})();
