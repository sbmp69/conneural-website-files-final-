// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Function to handle smooth scrolling
    function scrollToElement(target) {
        if (!target) return;
        
        const headerOffset = 100; // Adjust based on your header height
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    // Handle click events on the document
    document.addEventListener('click', function(event) {
        // Check if the clicked element is an anchor with a hash
        let targetElement = event.target.closest('a[href^="#"]');
        
        if (!targetElement) return;
        
        const href = targetElement.getAttribute('href');
        
        // Skip if it's just a plain # or starts with #!
        if (href === '#' || href.startsWith('#!')) return;
        
        // Prevent default anchor behavior
        event.preventDefault();
        
        // Get the target element to scroll to
        const targetId = href.substring(1);
        const target = document.getElementById(targetId) || document.querySelector(href);
        
        if (target) {
            scrollToElement(target);
            
            // Update URL without page jump
            if (history.pushState) {
                history.pushState(null, null, href);
            } else {
                location.hash = href;
            }
        }
    });
    
    // Handle hash in URL on page load
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            // Small timeout to ensure the page has fully loaded
            setTimeout(() => {
                scrollToElement(target);
            }, 100);
        }
    }
});
