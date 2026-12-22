// Analytics: every interaction pushes a named event into the GTM dataLayer
function track(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
}

// Outbound links and in-page navigation (delegated, so the dynamically
// injected support button is covered too)
document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (!href || href === '#') return;

    var target;
    try {
        target = new URL(link.href, window.location.href);
    } catch (error) {
        return;
    }

    if (target.hostname !== window.location.hostname) {
        track('outbound_click', {
            link_url: target.href,
            link_domain: target.hostname,
            link_text: (link.textContent || '').trim().slice(0, 100)
        });
        return;
    }

    if (href.charAt(0) === '#') {
        var nav = link.closest('.index-nav, .sticky-nav, .footer-minimal-nav, .site-nav, .docs-sidebar, .page-toc, .pager');
        if (!nav) return;
        var location = nav.classList.contains('index-nav') ? 'hero' :
            nav.classList.contains('sticky-nav') ? 'sticky' :
            nav.classList.contains('docs-sidebar') ? 'sidebar' :
            nav.classList.contains('page-toc') ? 'toc' :
            nav.classList.contains('pager') ? 'pager' :
            nav.classList.contains('site-nav') ? 'header' : 'footer';
        track('nav_click', { section: href.slice(1) || 'top', nav_location: location });
    }
});

// Content engagement: report each pillar once it has been read
var seenSections = {};
if ('IntersectionObserver' in window) {
    var sectionViewObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.id;
            if (!id || seenSections[id]) return;
            seenSections[id] = true;
            track('section_view', { section: id });
            sectionViewObserver.unobserve(entry.target);
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('main section.pillar').forEach(function (section) {
        sectionViewObserver.observe(section);
    });
}

// Scroll depth milestones
var scrollMilestones = [25, 50, 75, 90];
var trackedMilestones = {};

function trackScrollDepth() {
    var docHeight = document.body.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    var percent = Math.round((window.scrollY / docHeight) * 100);
    scrollMilestones.forEach(function (milestone) {
        if (percent >= milestone && !trackedMilestones[milestone]) {
            trackedMilestones[milestone] = true;
            track('scroll_depth', { percent_scrolled: milestone });
        }
    });
}

// Scroll Reveal Animation (initialized first so content is never left hidden)
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.05
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.pillar, .designer-profile, .comparison-item, .surface-subtle').forEach((el) => {
    el.classList.add('reveal-element');
    revealObserver.observe(el);
});

// Initialize Lucide icons (guard against a failed CDN load)
function refreshIcons() {
    if (window.lucide) window.lucide.createIcons();
}

refreshIcons();

// Lucide is deferred, so render the icons once it has executed
window.addEventListener('DOMContentLoaded', refreshIcons);

// Demo links: placeholder anchors should not jump to the top
document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
});

document.querySelectorAll('.copy-button').forEach(button => {
    button.addEventListener('click', function() {
        const box = this.closest('.installation-box');
        const code = box.querySelector('code').innerText;
        const textSpan = this.querySelector('.button-text');
        const iconElement = this.querySelector('.icon');
        
        navigator.clipboard.writeText(code).then(() => {
            const originalText = textSpan.innerText;
            textSpan.innerText = 'Copied';
            this.classList.add('copied');

            track('install_command_copy', {
                copy_location: box.id === 'install' ? 'install_section' : 'hero'
            });
            
            // Store original icon name
            const originalIconName = iconElement.getAttribute('data-lucide') || 'copy';
            
            // Create temporary <i> tag for Lucide to replace
            const tempIcon = document.createElement('i');
            tempIcon.setAttribute('data-lucide', 'check');
            tempIcon.className = 'icon icon--small';
            iconElement.replaceWith(tempIcon);
            refreshIcons();
            
            setTimeout(() => {
                textSpan.innerText = originalText;
                this.classList.remove('copied');
                
                // Revert icon
                const currentIcon = this.querySelector('.icon');
                const revertIcon = document.createElement('i');
                revertIcon.setAttribute('data-lucide', originalIconName);
                revertIcon.className = 'icon icon--small';
                currentIcon.replaceWith(revertIcon);
                refreshIcons();
            }, 2000);
        });
    });
});

// Demo: Purposeful Animation (Case Study 06)
const demoCopyBtn = document.getElementById('demo-copy-btn');
if (demoCopyBtn) {
    demoCopyBtn.addEventListener('click', function() {
        const textSpan = document.getElementById('demo-copy-text');
        const iconEl = document.getElementById('demo-copy-icon');

        // Swap icon to check
        const checkIcon = document.createElement('i');
        checkIcon.setAttribute('data-lucide', 'check');
        checkIcon.className = 'icon icon--small';
        iconEl.replaceWith(checkIcon);
        refreshIcons();

        textSpan.textContent = 'Copied!';
        demoCopyBtn.classList.add('confirmed');

        track('demo_copy_click', { case_study: 'purposeful_animation' });

        setTimeout(() => {
            // Revert
            const copyIcon = document.createElement('i');
            copyIcon.setAttribute('data-lucide', 'copy');
            copyIcon.id = 'demo-copy-icon';
            copyIcon.className = 'icon icon--small';
            demoCopyBtn.querySelector('[data-lucide]').replaceWith(copyIcon);
            refreshIcons();

            textSpan.textContent = 'Copy Command';
            demoCopyBtn.classList.remove('confirmed');
        }, 2000);
    });
}

// Documentation: add a copy button to every code block
document.querySelectorAll('.prose pre').forEach((pre) => {
    const code = pre.querySelector('code');
    if (!code) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.textContent = 'Copy';

    button.addEventListener('click', () => {
        navigator.clipboard.writeText(code.innerText).then(() => {
            button.textContent = 'Copied';
            const language = (code.className.match(/language-(\w+)/) || [])[1] || 'text';
            track('code_copy', { page: window.location.pathname, language: language });
            setTimeout(() => { button.textContent = 'Copy'; }, 1500);
        });
    });

    // Keep the button outside the horizontally scrollable <pre>.
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    wrapper.appendChild(button);
});

// FAQ: report which questions are opened
document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
        if (!item.open) return;
        const summary = item.querySelector('summary');
        track('faq_open', {
            question: (summary ? summary.textContent : '').trim().slice(0, 120),
            page: window.location.pathname
        });
    });
});

// Sticky Navigation
const stickyNav = document.getElementById('sticky-nav');
const stickyNavLinksContainer = document.getElementById('sticky-nav-links');
const navToggle = document.getElementById('nav-toggle');
const activeSectionName = document.getElementById('active-section-name');
const heroSection = document.querySelector('header.hero');
const pillars = document.querySelectorAll('.pillar');
const stickyLinks = document.querySelectorAll('.sticky-nav-link');

// Show/hide sticky nav based on hero visibility
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            stickyNav.classList.add('is-visible');
        } else {
            stickyNav.classList.remove('is-visible');
            // Close mobile menu if hero is visible again
            setMenuState(false);
        }
    });
}, { threshold: 0.1 });

if (heroSection) {
    heroObserver.observe(heroSection);
}

// Mobile Nav Toggle Logic
function setMenuState(isOpen) {
    if (!navToggle || !stickyNavLinksContainer) return;
    stickyNavLinksContainer.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));

    const menuText = navToggle.querySelector('.menu-text');
    if (menuText) menuText.textContent = isOpen ? 'Close' : 'Menu';

    const icon = navToggle.querySelector('[data-lucide]');
    if (icon) {
        const newIcon = document.createElement('i');
        newIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        newIcon.className = 'icon icon--small';
        icon.replaceWith(newIcon);
        refreshIcons();
    }
}

if (navToggle && stickyNavLinksContainer) {
    navToggle.addEventListener('click', () => {
        setMenuState(!stickyNavLinksContainer.classList.contains('is-open'));
    });

    // Close menu when a link is clicked
    stickyLinks.forEach(link => {
        link.addEventListener('click', () => setMenuState(false));
    });

    // Close menu with Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && stickyNavLinksContainer.classList.contains('is-open')) {
            setMenuState(false);
        }
    });
}

// Scroll spy: highlight active section and update mobile title
function updateScrollSpy() {
    let current = '';
    let currentTitle = '';

    pillars.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 120)) {
            current = section.getAttribute('id');
            currentTitle = section.querySelector('h2')?.textContent || '';
        }
    });

    stickyLinks.forEach(link => {
        const isActive = link.dataset.section === current;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    if (activeSectionName && currentTitle) {
        activeSectionName.textContent = currentTitle;
    }
}

// Reading progress
const progressBar = document.getElementById('reading-progress');

function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
        updateScrollSpy();
        updateProgress();
        trackScrollDepth();
        scrollTicking = false;
    });
}, { passive: true });

updateScrollSpy();
updateProgress();

// Theme Toggle Logic
// The single source of truth is <meta name="color-scheme">:
// "light dark" follows the OS, "light"/"dark" pin an override.
const themeToggle = document.getElementById('theme-toggle');
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredTheme() {
    try {
        const stored = localStorage.getItem('theme');
        return stored === 'light' || stored === 'dark' ? stored : null;
    } catch (error) {
        return null;
    }
}

function getSystemTheme() {
    return darkSchemeQuery.matches ? 'dark' : 'light';
}

function getCurrentTheme() {
    return getStoredTheme() || getSystemTheme();
}

function syncThemeToggle() {
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(getCurrentTheme() === 'dark'));
}

function applyTheme(theme) {
    if (colorSchemeMeta) {
        colorSchemeMeta.content = theme || 'light dark';
    }
    syncThemeToggle();
}

syncThemeToggle();

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const systemTheme = getSystemTheme();
        const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        // Two-state toggle: choosing the OS scheme again clears the override.
        const storedTheme = nextTheme === systemTheme ? null : nextTheme;
        try {
            if (storedTheme) {
                localStorage.setItem('theme', storedTheme);
            } else {
                localStorage.removeItem('theme');
            }
        } catch (error) {
            // Storage may be blocked; the override still applies for this page view.
        }
        applyTheme(storedTheme);
        track('theme_toggle', { theme: nextTheme });
    });
}

// Keep other tabs in sync with the stored override.
window.addEventListener('storage', (event) => {
    if (event.key === 'theme' || event.key === null) {
        applyTheme(getStoredTheme());
    }
});

// When following the OS, keep the toggle state in sync with system changes.
if (darkSchemeQuery.addEventListener) {
    darkSchemeQuery.addEventListener('change', syncThemeToggle);
} else if (darkSchemeQuery.addListener) {
    darkSchemeQuery.addListener(syncThemeToggle);
}
// Portrait dithering: apply an ordered (Bayer 8x8) dither at the portrait's
// real on-screen size instead of baking it into the image, so dots stay
// crisp at any width, pixel ratio and theme.
(function initPortraitDither() {
    const images = document.querySelectorAll('.designer-image');
    if (!images.length) return;
    if (!document.createElement('canvas').getContext) return;

    const BAYER = [
         0, 32,  8, 40,  2, 34, 10, 42,
        48, 16, 56, 24, 50, 18, 58, 26,
        12, 44,  4, 36, 14, 46,  6, 38,
        60, 28, 52, 20, 62, 30, 54, 22,
         3, 35, 11, 43,  1, 33,  9, 41,
        51, 19, 59, 27, 49, 17, 57, 25,
        15, 47,  7, 39, 13, 45,  5, 37,
        63, 31, 55, 23, 61, 29, 53, 21
    ].map(function(value) { return (value + 0.5) / 64; });

    const CONTRAST = 1.45;
    const MIDPOINT = 0.5;

    function isDarkTheme() {
        const meta = document.querySelector('meta[name="color-scheme"]');
        const scheme = meta ? meta.getAttribute('content') : '';
        if (scheme === 'dark') return true;
        if (scheme === 'light') return false;
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function inkFor(isDark) {
        const fallback = isDark ? [242, 242, 242] : [25, 25, 25];
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--ui-text').trim();
        const match = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (!match) return fallback;
        let hex = match[1];
        if (hex.length === 3) hex = hex.split('').map(function(c) { return c + c; }).join('');
        return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
    }

    function renderPortrait(img) {
        const canvas = img._ditherCanvas;
        const tmp = img._ditherTmp;
        if (!canvas || !img.naturalWidth) return;

        const width = Math.round(img.clientWidth);
        const height = Math.round(img.clientHeight);
        if (!width || !height) return;

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
        if (tmp.width !== width || tmp.height !== height) {
            tmp.width = width;
            tmp.height = height;
        }

        // Average the photo down to CSS pixels first, then threshold per pixel.
        const tctx = tmp.getContext('2d', { willReadFrequently: true });
        tctx.imageSmoothingEnabled = true;
        tctx.imageSmoothingQuality = 'high';
        tctx.clearRect(0, 0, width, height);
        tctx.drawImage(img, 0, 0, width, height);
        const source = tctx.getImageData(0, 0, width, height).data;

        const ctx = canvas.getContext('2d');
        const frame = ctx.createImageData(width, height);
        const data = frame.data;
        const dark = isDarkTheme();
        const ink = inkFor(dark);

        for (let y = 0; y < height; y++) {
            const row = (y & 7) * 8;
            for (let x = 0; x < width; x++) {
                const i = (y * width + x) * 4;
                const luminance = (0.299 * source[i] + 0.587 * source[i + 1] + 0.114 * source[i + 2]) / 255;
                let v = (luminance - MIDPOINT) * CONTRAST + MIDPOINT;
                v = v < 0 ? 0 : v > 1 ? 1 : v;
                const isLight = v >= BAYER[row + (x & 7)];
                // Light paper: ink covers the dark pixels. Dark paper: ink covers the light ones.
                if (dark ? isLight : !isLight) {
                    data[i] = ink[0];
                    data[i + 1] = ink[1];
                    data[i + 2] = ink[2];
                    data[i + 3] = 255;
                }
            }
        }
        ctx.putImageData(frame, 0, 0);
        canvas.classList.add('is-ready');
        img.classList.add('is-dithered');
    }

    function setup(img) {
        if (img._ditherCanvas || !img.naturalWidth) return;

        const figure = img.parentElement;
        const canvas = document.createElement('canvas');
        canvas.className = 'designer-image-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        figure.appendChild(canvas);

        img._ditherCanvas = canvas;
        img._ditherTmp = document.createElement('canvas');

        const schedule = function() {
            if (img._ditherFrame) return;
            img._ditherFrame = requestAnimationFrame(function() {
                img._ditherFrame = null;
                renderPortrait(img);
            });
        };

        renderPortrait(img);

        if ('ResizeObserver' in window) {
            img._ditherResize = new ResizeObserver(schedule);
            img._ditherResize.observe(figure);
        } else {
            window.addEventListener('resize', schedule);
        }
        img._ditherRedraw = schedule;
    }

    images.forEach(function(img) {
        if (img.complete && img.naturalWidth) setup(img);
        else img.addEventListener('load', function() { setup(img); }, { once: true });
    });

    // Redraw with the correct ink colour when the theme changes.
    function redrawAll() {
        images.forEach(function(img) {
            if (img._ditherRedraw) img._ditherRedraw();
        });
    }

    const schemeObserver = new MutationObserver(redrawAll);
    schemeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (schemeMeta) schemeObserver.observe(schemeMeta, { attributes: true, attributeFilter: ['content'] });

    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (darkQuery.addEventListener) darkQuery.addEventListener('change', redrawAll);
})();
