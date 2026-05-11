/* ══════════════════════════════════════════
   AAQIL AHAMED — Portfolio v3.0
   Coffee & White · Network Engineering · Vektra
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ────────────────────
    // REVEAL ON SCROLL
    // ────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mob-link');

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.45, rootMargin: '-10% 0px -25% 0px' });

    sections.forEach(s => navObserver.observe(s));

    // ────────────────────
    // SYSTEM UPLINK TOASTS
    // ────────────────────
    const toastContainer = document.getElementById('toast-container');

    function triggerUplinkToast(platform) {
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = 'uplink-toast';
        const platformName = platform.toUpperCase().replace(/\s+/g, '_');
        toast.innerHTML = `<span>ESTABLISHING_UPLINK_TO_[${platformName}]...</span> <span class="success">SUCCESS</span>`;
        
        toastContainer.appendChild(toast);

        // Auto-remove after 3.8 seconds
        setTimeout(() => {
            toast.classList.add('fadeOut');
            setTimeout(() => toast.remove(), 500);
        }, 3800);
    }

    // Bind toasts to all social links (Dock, Header, Footer)
    const socialSelectors = '.social-bubble, .social-bubble-mini, .social-bubble-footer';
    document.querySelectorAll(socialSelectors).forEach(bubble => {
        bubble.addEventListener('click', (e) => {
            // No e.preventDefault() here to allow link opening
            const platform = bubble.getAttribute('data-platform') || 'EXTERNAL_NODE';
            triggerUplinkToast(platform);
        });
    });

    // ────────────────────
    // MOBILE LONG-PRESS LABELS
    // ────────────────────
    let pressTimer;

    document.querySelectorAll('.social-bubble').forEach(bubble => {
        bubble.addEventListener('touchstart', (e) => {
            pressTimer = window.setTimeout(() => {
                bubble.classList.add('active-press');
            }, 500);
        });

        bubble.addEventListener('touchend', () => {
            clearTimeout(pressTimer);
            setTimeout(() => bubble.classList.remove('active-press'), 1500);
        });

        bubble.addEventListener('touchmove', () => {
            clearTimeout(pressTimer);
        });
    });



    // ────────────────────
    // MOBILE MENU TOGGLE
    // ────────────────────
    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.getElementById('nav-overlay');
    const overlayLinks = document.querySelectorAll('.overlay-link');

    if (menuToggle && navOverlay) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navOverlay.classList.toggle('open');
            document.body.style.overflow = navOverlay.classList.contains('open') ? 'hidden' : '';
        });

        overlayLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navOverlay.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ────────────────────
    // ARCHITECTURE TOGGLE
    // ────────────────────
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const probText = document.querySelector('.content-problem');
    const solText = document.querySelector('.content-solution');

    if (toggleBtns.length > 0 && probText && solText) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                if (btn.getAttribute('data-type') === 'solution') {
                    probText.classList.add('hidden');
                    solText.classList.remove('hidden');
                } else {
                    probText.classList.remove('hidden');
                    solText.classList.add('hidden');
                }
            });
        });
    }
});

// ────────────────────
// LIGHTBOX (Lab Gallery)
// ────────────────────
const lightboxData = {
    ccie: {
        title: 'CCIE-Grade Enterprise Network Topology',
        tags: ['Cisco IOS XE', 'BGP', 'OSPF', 'VRF-Lite', 'GNS3'],
        description: 'A robust three-tier architecture designed for enterprise scalability and sub-second convergence.',
        protocols: [
            { name: 'BGP AS65001', info: 'External peering with route filtering and redundant path selection.' },
            { name: 'OSPF Area 0', info: 'Backbone routing with fast-hello timers for 200ms failover detection.' },
            { name: 'VRF-Lite', info: 'Virtual routing instances for complete branch data plane separation.' },
            { name: 'HSRP / GLBP', info: 'Gateway redundancy at the distribution layer.' },
        ]
    },
    'log-ccie': {
        title: 'Mastering the Core: The CCIE Discipline',
        tags: ['Networking', 'Architecture', 'Strategy'],
        description: 'Obtaining CCIE-level discipline isn\'t just about routing; it\'s about understanding deterministic systems at scale.',
        protocols: [
            { name: 'Reliability', info: 'Designing for 99.999% uptime through deterministic path selection and sub-second convergence.' },
            { name: 'Scale', info: 'Hierarchical design principles that allow a network to grow without increasing complexity linearly.' },
            { name: 'Security', info: 'Zero-trust infrastructure where every packet is vetted and every path is verified.' }
        ]
    },
    'log-offline': {
        title: 'The Engineering of Perpetual Resilience',
        tags: ['Software', 'Offline-First', 'SQL'],
        description: 'Resilience is built at the edge. Exploring localized reconciliation models for enterprise survival.',
        protocols: [
            { name: 'Local Persistence', info: 'Using standalone SQL Server Express instances on every terminal for zero-latency commits.' },
            { name: 'Sync Engine', info: 'A background reconciliation node that handles two-way state merging once connectivity is restored.' },
            { name: 'Conflict Resolution', info: 'Vector-clock based reconciliation to ensure data integrity across 48-hour outages.' }
        ]
    },
    'log-bridge': {
        title: 'Full-Stack Networking: The Rare Bridge',
        tags: ['Full-Stack', 'Systems', 'React'],
        description: 'How knowing the BGP convergence time informs the timeout logic in your React frontend.',
        protocols: [
            { name: 'Latency Budget', info: 'Calculated timeouts based on physical layer path distance and protocol switching speeds.' },
            { name: 'Connection State', info: 'Integrating navigator.onLine with physical heartbeats to prevent data ghosting.' },
            { name: 'Buffer Management', info: 'Intelligent queuing that prioritize critical system state over cosmetic updates.' }
        ]
    }
};

function openLightbox(id) {
    const data = lightboxData[id];
    if (!data) return;

    // Content mapping
    const diagramEl = document.getElementById('lb-diagram');
    const infoEl = document.getElementById('lb-info');
    const lightbox = document.getElementById('lightbox');

    diagramEl.innerHTML = '';
    
    // Look for SVG in the corresponding card (Lab only)
    const card = document.getElementById('lab-' + id);
    const svg = card ? card.querySelector('.lab-svg') : null;
    
    if (svg) {
        diagramEl.appendChild(svg.cloneNode(true));
        diagramEl.style.display = 'flex';
        lightbox.querySelector('.lightbox-content').style.gridTemplateColumns = '1fr 1fr';
    } else {
        diagramEl.style.display = 'none';
        lightbox.querySelector('.lightbox-content').style.gridTemplateColumns = '1fr';
    }

    // Info panel
    let html = `<h3>${data.title}</h3><div class="lb-tags" style="margin-bottom:0.8rem">`;
    data.tags.forEach(t => html += `<span class="lb-tag">${t}</span>`);
    html += `</div><p>${data.description}</p><ul class="proto-list">`;
    data.protocols.forEach(p => {
        html += `<li><span class="proto-name">${p.name}</span><span>${p.info}</span></li>`;
    });
    html += '</ul>';
    infoEl.innerHTML = html;

    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}

function closeLightboxOverlay(e) {
    if (e.target.id === 'lightbox') closeLightbox();
}



// ────────────────────
// CV DOWNLOAD  
// ────────────────────
function downloadCV(btn) {
    btn.textContent = '✓ Preparing...';
    btn.style.pointerEvents = 'none';
    setTimeout(() => {
        btn.textContent = 'Download CV';
        btn.style.pointerEvents = '';
    }, 2000);
}
