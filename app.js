/* =============================================
   GUARDIANNET 2.0 — MAIN APPLICATION SCRIPT
   ============================================= */

// ======== CURSOR GLOW ========
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// ======== PARTICLE CANVAS ========
const canvas = document.getElementById('particleCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
            const colors = ['#818cf8', '#38bdf8', '#34d399', '#a78bfa'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        // Draw connecting lines
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist < 100) {
                    ctx.save();
                    ctx.globalAlpha = (1 - dist / 100) * 0.08;
                    ctx.strokeStyle = '#818cf8';
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                    ctx.restore();
                }
            });
        });
        animId = requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// ======== NAVBAR SCROLL ========
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ======== HAMBURGER MENU ========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const spans = hamburger.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('open');
        }
    });
}

// ======== COUNTER ANIMATION ========
function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// ======== INTERSECTION OBSERVER ========
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            // Counter
            if (entry.target.classList.contains('counter') || entry.target.dataset.target) {
                animateCounter(entry.target);
            }
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('[data-aos], .counter, [data-target]').forEach(el => observer.observe(el));

// ======== HERO PREVIEW COUNTERS ========
document.querySelectorAll('.psc-num[data-target]').forEach(el => {
    setTimeout(() => animateCounter(el), 800);
});

// ======== CONTACT FORM ========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span> Sending...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            contactForm.reset();
            showToast('Message sent successfully! We\'ll respond within 24 hours.', 'success');
        }, 1800);
    });
}

// ======== TOAST SYSTEM ========
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(50px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ======== LOGIN FORM ========
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = loginForm.querySelector('.btn-auth');
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span> Signing In...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            // Demo: redirect to appropriate dashboard
            if (email.includes('admin')) {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'dashboard.html';
            }
        }, 1500);
    });
}

// ======== REGISTER FORM ========
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = registerForm.querySelector('.btn-auth');
        const originalText = btn.innerHTML;
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;
        
        if (password !== confirm) {
            showToast('Passwords do not match!', 'error');
            return;
        }

        btn.innerHTML = '<span class="spinner"></span> Creating Account...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            showToast('Account created! Redirecting to login...', 'success');
            setTimeout(() => window.location.href = 'login.html?registered=true', 1500);
        }, 2000);
    });
}

// ======== PASSWORD TOGGLE ========
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.parentElement.querySelector('input');
        if (input.type === 'password') {
            input.type = 'text';
            btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            input.type = 'password';
            btn.innerHTML = '<i class="fas fa-eye"></i>';
        }
    });
});

// ======== DASHBOARD — LIVE CLOCK ========
function updateClock() {
    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-IN', { hour12: true });
    }
}
updateClock();
setInterval(updateClock, 1000);

// ======== DASHBOARD — SOS BUTTON ========
const sosBtn = document.getElementById('sosBtn');
if (sosBtn) {
    sosBtn.addEventListener('click', () => {
        if (confirm('⚠️ EMERGENCY ALERT\n\nThis will immediately notify:\n• Local authorities\n• Your registered guardians\n• System emergency team\n\nProceed with SOS?')) {
            sosBtn.innerHTML = '<span class="spinner"></span> ALERTING...';
            sosBtn.disabled = true;
            sosBtn.style.background = 'linear-gradient(135deg, #7f1d1d, #dc2626)';
            setTimeout(() => {
                showToast('🚨 SOS Alert sent! Help is on the way. Stay calm.', 'error');
                sosBtn.innerHTML = '<i class="fas fa-triangle-exclamation"></i> SOS SENT';
                setTimeout(() => {
                    sosBtn.innerHTML = '<i class="fas fa-triangle-exclamation"></i> SOS ALERT';
                    sosBtn.disabled = false;
                    sosBtn.style.background = '';
                }, 10000);
            }, 1500);
        }
    });
}

// ======== ADMIN INCIDENT STATUS UPDATE ========
document.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', () => {
        showToast(`Incident status updated to "${select.value}"`, 'success');
    });
});

// ======== SEARCH FILTER ========
const searchInput = document.getElementById('incidentSearch');
if (searchInput) {
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        document.querySelectorAll('.data-table tbody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}

// ======== SMOOTH SCROLL ========
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ======== ADD CHILD FORM ========
const addChildForm = document.getElementById('addChildForm');
if (addChildForm) {
    addChildForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = addChildForm.querySelector('.btn-auth');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span> Saving...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = orig;
            btn.disabled = false;
            addChildForm.reset();
            showToast('Child profile added successfully!', 'success');
        }, 1500);
    });
}

// ======== REPORT FORM ========
const reportForm = document.getElementById('reportForm');
if (reportForm) {
    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = reportForm.querySelector('.btn-auth');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span> Submitting Report...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = orig;
            btn.disabled = false;
            showToast('Incident reported successfully! Case ID #' + Math.floor(Math.random()*9000+1000), 'success');
            reportForm.reset();
        }, 2000);
    });
}

// ======== MINI CHART ANIMATION ========
const chartBars = document.querySelectorAll('.chart-bar');
chartBars.forEach((bar, i) => {
    bar.style.animationDelay = `${i * 0.1}s`;
});

// ======== PAGE LOAD ANIMATION ========
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});

// ======== URL PARAMS (register success) ========
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('registered') === 'true') {
    setTimeout(() => showToast('Registration successful! Please sign in.', 'success'), 500);
}

// ======== FEEDBACK FORM ========
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = feedbackForm.querySelector('.btn-auth');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span class="spinner"></span> Submitting...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = orig;
            btn.disabled = false;
            feedbackForm.reset();
            showToast('Feedback submitted! Thank you for helping us improve.', 'success');
        }, 1500);
    });
}

// ======== STAR RATING ========
document.querySelectorAll('.star-rating .star').forEach((star, i, stars) => {
    star.addEventListener('click', () => {
        stars.forEach((s, j) => {
            s.style.color = j <= i ? '#fbbf24' : '';
        });
        const ratingInput = document.getElementById('ratingValue');
        if (ratingInput) ratingInput.value = i + 1;
    });
    star.addEventListener('mouseover', () => {
        stars.forEach((s, j) => {
            s.style.color = j <= i ? '#fbbf24' : '#374151';
        });
    });
    star.addEventListener('mouseout', () => {
        const val = parseInt(document.getElementById('ratingValue')?.value || 0);
        stars.forEach((s, j) => {
            s.style.color = j < val ? '#fbbf24' : '';
        });
    });
});

window.showToast = showToast;
