document.addEventListener('DOMContentLoaded', () => {
    // Header shadow on scroll effect
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();

    // The D-ID snippet from agent.d-id.com is loaded as an ES module 
    // and will automatically initialize the agent inside `#d-id-container`
    
    // We can just listen to iframe load or internal mutations if we wanted to remove the placeholder,
    // but the D-ID script typically wipes out or overwrites existing children inside the data-target-id.
    // If it appends, we can remove the placeholder.
    
    const container = document.getElementById('d-id-container');
    const observer = new MutationObserver((mutations) => {
        for (let mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                const placeholder = container.querySelector('.agent-placeholder');
                if (placeholder && mutation.addedNodes[0] !== placeholder) {
                    placeholder.style.display = 'none';
                }
            }
        }
    });

    if (container) {
        observer.observe(container, { childList: true });
    }

});
