// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.md\\:hidden');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeButton = document.querySelector('.close-menu');
    const menuLinks = mobileMenu?.querySelectorAll('a');

    if (!menuButton || !mobileMenu || !closeButton) return;

    // Toggle menu function
    function toggleMenu() {
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            document.body.style.overflow = '';
        }
    }

    // Event listeners
    menuButton.addEventListener('click', toggleMenu);
    closeButton.addEventListener('click', toggleMenu);

    // Close menu when clicking on links
    if (menuLinks) {
        menuLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    // Close menu when clicking outside
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            toggleMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            toggleMenu();
        }
    });
});
