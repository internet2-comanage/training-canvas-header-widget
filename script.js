        // Function to get URL parameters
        function getParameterByName(name, url) {
            if (!url) url = window.location.href;
            name = name.replace(/[\[\]]/g, '\\$&');
            var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
                results = regex.exec(url);
            if (!results) return null;
            if (!results[2]) return '';
            return decodeURIComponent(results[2].replace(/\+/g, ' '));
        }

        // Get values from URL parameters
        var param1 = getParameterByName('param1');
        var param2 = getParameterByName('param2');

        // Display values on the page
        document.addEventListener('DOMContentLoaded', function () {
            document.getElementById('param1').textContent = 'Parameter 1: ' + param1;
            document.getElementById('param2').textContent = 'Parameter 2: ' + param2;
        });
/*
// Function to get URL parameters
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

// Get values from URL parameters
var topic = getParameterByName('topic');
var param1 = getParameterByName('param1');
var param2 = getParameterByName('param2');

// Define functions to replace values based on the configuration
function replaceTopicValue(value) {
    if (topicConfig.hasOwnProperty(value)) {
        return topicConfig[value];
    }
    return value;
}

function replaceParam2Value(value) {
    if (param2Config.hasOwnProperty(value)) {
        return param2Config[value];
    }
    return value;
}

// Substitute topic and param2 with values from the external configurations
topic = replaceTopicValue(topic);
// param1 = replaceParam2Value(param1);
// param2 = replaceParam2Value(param2);

// Display values on the page
document.addEventListener('DOMContentLoaded', function () {
    // Use id='customId' for an anchor tag (link)
    var linkElement = document.getElementById('customId');
    linkElement.textContent = 'Parameter 1: ' + topic;
    linkElement.href = 'https://example.com'; // Replace with your desired link
    document.getElementById('topic').textContent = 'Topic: ' + topic;
    document.getElementById('param1').textContent = 'Parameter 1: ' + param1;
    document.getElementById('param2').textContent = 'Parameter 2: ' + param2;
});
*/