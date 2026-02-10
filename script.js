document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            mobileMenuToggle.classList.toggle('open');
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            mobileMenuToggle.classList.remove('open');
        });
    });

    // Reveal Animation on Scroll
    const revealElements = document.querySelectorAll('.feature-card, .vehicle-card, .section-header');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                // Add a small delay for grid items to create a stagger effect
                if (element.classList.contains('feature-card') || element.classList.contains('vehicle-card')) {
                    const delay = (index % 3) * 100; // Stagger based on column position (approx)
                    setTimeout(() => {
                        element.classList.add('active');
                    }, delay);
                } else {
                    element.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load
});
