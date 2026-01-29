// Footer functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for footer links
    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add current year to copyright
    const copyrightElement = document.querySelector('.footer-bottom p');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.innerHTML = copyrightElement.innerHTML.replace('2024', currentYear);
    }

    // Social media links (you can update these with actual URLs)
    const socialLinks = document.querySelectorAll('.social-link');
    const socialUrls = [
        'https://facebook.com/ashaimanhostels',
        'https://instagram.com/ashaimanhostels',
        'https://twitter.com/ashaimanhostels',
        'https://linkedin.com/company/ashaimanhostels'
    ];

    socialLinks.forEach((link, index) => {
        link.href = socialUrls[index];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
});