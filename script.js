/* ========================================
   Portfolio - Wrisni Naila Husna
   script.js
======================================== */

// ─── CURSOR ───
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.left = mx + 'px';
    cursorDot.style.top = my + 'px';
});

(function animCursor() {
    cx += (mx - cx) * 0.14;
    cy += (my - cy) * 0.14;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    requestAnimationFrame(animCursor);
})();

document.querySelectorAll('a, button, .skill-card, .project-card, .stat-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ─── NAV SCROLL ───
const navbar = document.getElementById('navbar');
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    backToTopBtn.classList.toggle('show', window.scrollY > 400);
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── SCROLL REVEAL ───
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── SKILL BARS ───
document.querySelectorAll('.skill-card').forEach(card => {
    const fill = card.querySelector('.skill-fill');
    const skillObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                setTimeout(() => {
                    fill.style.width = card.dataset.progress + '%';
                }, 200);
                skillObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });
    skillObserver.observe(card);
});

// ─── COUNTER ANIMATION ───
function animateCount(el, target, duration = 1500) {
    if (!el) return; // cegah error kalau null

    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;

        const progress = Math.min((timestamp - startTime) / duration, 1);
        el.textContent = Math.floor(progress * target);

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = target + '+';
        }
    }

    requestAnimationFrame(step);
}

// About section stats counter
const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) {
    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.stat-number').forEach(el => {
                    animateCount(el, +el.dataset.target);
                });
                statsObserver.disconnect();
            }
        });
    }, { threshold: 0.4 });
    statsObserver.observe(statsGrid);
}

// ─── PROJECT FILTER ───
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        document.querySelectorAll('.project-card').forEach(card => {
            const isVisible = filter === 'all' || card.dataset.category === filter;
            card.style.transition = 'opacity .35s, transform .35s';

            if (isVisible) {
                card.style.display = '';
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = '';
                });
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.92)';
                setTimeout(() => {
                    if (filter !== 'all' && card.dataset.category !== filter) {
                        card.style.display = 'none';
                    }
                }, 350);
            }
        });
    });
});