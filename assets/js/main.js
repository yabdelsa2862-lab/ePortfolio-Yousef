// ═════════════════════════════════════════════════════════════════════
// YOUSEF ABDELSALAM — MAIN PORTFOLIO SCRIPT
// University of Guelph · Software Engineering '28
// ═════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // ── 1. Active Navigation Link ─────────────────────────────────────
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links a, #mobile-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const cleanHref = href.replace('./', '');
        if (currentPath.endsWith(cleanHref) || 
            (cleanHref === 'index.html' && (currentPath.endsWith('/') || currentPath === '' || currentPath.endsWith('index.html')))) {
            link.classList.add('active');
        }
    });

    // ── 2. Mobile Menu Toggle ─────────────────────────────────────────
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            navToggle.setAttribute('aria-expanded', !isHidden);
        });
    }

    // ── 3. Scroll Reveal Observer ─────────────────────────────────────
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    // ── 4. Toast Alert Manager ────────────────────────────────────────
    window.showToast = function(message, icon = 'fas fa-info-circle') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="${icon} text-blue-400"></i> <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    };

    // ── 5. Copy Phone Helper ──────────────────────────────────────────
    window.copyPhone = function() {
        const phone = '+1 (905) 865 1777';
        navigator.clipboard.writeText(phone).then(() => {
            window.showToast('Phone number copied to clipboard!', 'fas fa-phone');
        }).catch(() => {
            window.showToast('Phone: +1 (905) 865 1777', 'fas fa-phone');
        });
    };

    // ── 6. Download Trigger Helper ────────────────────────────────────
    window.handleDownload = function(e, filename, isMacOnly = false) {
        if (isMacOnly) {
            window.showToast('Downloading ' + filename + ' (Requires macOS + Xcode)', 'fab fa-apple');
        } else {
            window.showToast('Downloading ' + filename + '...', 'fas fa-download');
        }
    };
});
