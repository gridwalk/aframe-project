// A-Frame scene initialization and interactions
import './styles.css';

// Wait for the scene to be ready
document.addEventListener('DOMContentLoaded', () => {
  const scene = document.querySelector('a-scene');
  
  if (scene) {
    // Add event listeners for scene interactions
    scene.addEventListener('loaded', () => {
      console.log('A-Frame scene loaded successfully!');
      
      // Add click handlers for interactive elements
      const clickableElements = document.querySelectorAll('.clickable');
      
      clickableElements.forEach(element => {
        element.addEventListener('click', (event) => {
          console.log('Clicked on:', event.target.tagName);
          
          // Add a simple animation on click
          event.target.setAttribute('animation__click', {
            property: 'rotation',
            to: '0 360 0',
            dur: 1000,
            easing: 'easeInOutQuad'
          });
        });
      });
    });
  }
});

// VR mode detection
window.addEventListener('enter-vr', () => {
  console.log('Entered VR mode');
});

window.addEventListener('exit-vr', () => {
  console.log('Exited VR mode');
});
