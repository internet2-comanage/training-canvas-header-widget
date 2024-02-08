// Inside the parent window
window.addEventListener('message', function(event) {
    // Ensure the message is from a trusted source (optional)
    if (event.origin !== 'https://github.internet2.edu/pages/InCommon-Training/canvas-header-widget/index.html') return;

    if (event.data.action === 'refresh') {
        // Refresh the parent window
        location.reload();
    }
});