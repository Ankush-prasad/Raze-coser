// Simple carousel animation
const imageTrack = document.querySelector('.image-track');
if (imageTrack) {
    // Enable pause on hover functionality
    imageTrack.addEventListener('mouseenter', () => {
        imageTrack.style.animationPlayState = 'paused';
    });
    
    imageTrack.addEventListener('mouseleave', () => {
        imageTrack.style.animationPlayState = 'running';
    });
}
 