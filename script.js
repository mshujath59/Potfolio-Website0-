document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Cursor ---
    const cursor = document.getElementById('cursor');
    const cursorBlur = document.getElementById('cursor-blur');
    const links = document.querySelectorAll('a, button, .skill-tag, .project-card');

    const inputs = document.querySelectorAll('input, textarea');

    document.addEventListener('mousemove', (e) => {
        // Only show custom cursor if not hovering over inputs
        const isOverInput = Array.from(inputs).some(input => {
            const rect = input.getBoundingClientRect();
            return e.clientX >= rect.left && e.clientX <= rect.right && 
                   e.clientY >= rect.top && e.clientY <= rect.bottom;
        });

        if (isOverInput) {
            cursor.style.opacity = '0';
            cursorBlur.style.opacity = '0';
        } else {
            cursor.style.opacity = '1';
            cursorBlur.style.opacity = '0.5';
            
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Slight delay for the blur effect
            setTimeout(() => {
                cursorBlur.style.left = `${e.clientX}px`;
                cursorBlur.style.top = `${e.clientY}px`;
            }, 50);
        }
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorBlur.style.setProperty('--scale', '2');
            cursorBlur.style.background = 'rgba(0, 242, 255, 0.1)';
            cursorBlur.style.borderColor = 'transparent';
        });
        link.addEventListener('mouseleave', () => {
            cursorBlur.style.setProperty('--scale', '1');
            cursorBlur.style.background = 'transparent';
            cursorBlur.style.borderColor = 'var(--accent-primary)';
        });
    });

    // --- Progress Bar ---
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) progressBar.style.width = scrolled + "%";
    });

    // --- Scroll Reveal ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Form Submission ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Mock submission
            setTimeout(() => {
                alert('Thank you for reaching out! I will get back to you soon.');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.style.color = 'var(--accent-primary)';
            } else {
                link.style.color = 'var(--text-muted)';
            }
        });
    });

    // --- Parallax Effect for Background Glows ---
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        document.querySelector('.glow-1').style.transform = `translate(${x * 50}px, ${y * 50}px)`;
        document.querySelector('.glow-2').style.transform = `translate(${-x * 50}px, ${-y * 50}px)`;
    });
});
