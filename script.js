// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startBtn');
    
    // Add click event listener to the start button
    startBtn.addEventListener('click', function() {
        alert('Welcome to your project! You can now start building your application.');
        
        // You can add more functionality here
        console.log('Project started successfully!');
    });
    
    // Add some interactive animations
    const heroSection = document.getElementById('hero');
    
    // Fade in animation on page load
    setTimeout(() => {
        heroSection.style.opacity = '0';
        heroSection.style.transform = 'translateY(20px)';
        heroSection.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            heroSection.style.opacity = '1';
            heroSection.style.transform = 'translateY(0)';
        }, 100);
    }, 100);
    
    // Log that everything is loaded
    console.log('V1forassol project loaded successfully!');
});
