// Profile Photo Modal
const profilePhoto = document.getElementById('profile-photo');
const photoModal = document.getElementById('photo-modal');
const closeModalBtn = document.getElementById('close-modal');

if (profilePhoto && photoModal) {
    // Open modal on profile photo click
    profilePhoto.addEventListener('click', (e) => {
        e.stopPropagation();
        photoModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    // Close modal on close button click
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            photoModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal on background click
    photoModal.addEventListener('click', () => {
        photoModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !photoModal.classList.contains('hidden')) {
            photoModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        header.classList.add('shadow-sm');
    } else {
        header.classList.remove('shadow-sm');
    }
});

// Intersection Observer for fade-in animations on case study cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all case study cards
document.querySelectorAll('.card-case').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease-out ${index * 0.1}s, transform 0.5s ease-out ${index * 0.1}s`;
    observer.observe(el);
});

// Page load complete message
console.log('Profile website loaded successfully!');
