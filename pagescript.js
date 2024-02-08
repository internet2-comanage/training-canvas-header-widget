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
