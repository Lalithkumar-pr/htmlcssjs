// 1. Grab the button from the HTML using its ID
const contactButton = document.getElementById('alertButton');

// 2. Add an 'Event Listener' to listen for a click
contactButton.addEventListener('click', function() {
    // 3. The action that happens when clicked
    alert('Hello! The JavaScript muscle is officially working.');
});