// ---------------------------------------------
// Dynamic iFrame height for canvas-header-widget
// Adjust iframe height based on content
// ---------------------------------------------
function adjustIframeHeight() {
    console.log("in adjustIframeHeight() function");
    var iframe = document.getElementById('adj-height');
    if (iframe) {
        console.log("detected the adj-height iFrame");
        iframe.style.height = iframe.contentWindow.document.body.scrollHeight + 'px';
        console.log(iframe.style.height);
    }
}


// iFrame height listener

window.addEventListener('message', function(event) {
    // Ensure the message is from a trusted source (optional)
    if (event.origin !== 'https://github.internet2.edu/pages/InCommon-Training/canvas-header-widget/index.html') return;

    if (event.data.height) {
        // Adjust the height of the iframe
        var iframe = document.getElementById('adj-height');
        if (iframe) {
            iframe.style.height = event.data.height + 'px';
        }
    }
});