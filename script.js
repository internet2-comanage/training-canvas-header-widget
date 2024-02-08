// ---------------------------------------------
// Function to get URL parameters
// ---------------------------------------------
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
var pageIndex = getParameterByName('page');
var baseURL = 'https://internet2.instructure.com';

// ---------------------------------------------
// Define functions to set the header values from the page array
// ---------------------------------------------
function replacePageValue(value) {
    if (pageValue.hasOwnProperty(value)) {
        var resultobj = pageValue[value];
        return resultobj
    }
    return value;
}

var pageObj = replacePageValue(pageIndex);

var course = pageObj['course'];
var topic = pageObj['topic'];
var type = pageObj['type'];
var usecase = pageObj['usecase'];
var pageTitle = pageObj['title'];


// ---------------------------------------------
// Define functions to replace values based on the configuration
// ---------------------------------------------
function replaceCourseValue(value) {
    if (courseValues.hasOwnProperty(value)) {
        var resultArray = courseValues[value];
        return resultArray
    }
    return value;
}

function replaceTopicValue(value) {
    if (topicValues.hasOwnProperty(value)) {
        var topicObj = topicValues[value];
        var returnTopicObj = {name:'name',url: baseURL+'link'};
        returnTopicObj['name'] = topicObj['name'];

        // Set the URL based on the type - 1=module URL; 2=exercise URL
        //if (type[0]='module') {returnTopicObj['url'] = baseURL + topicObj['moduleURL']} else {returnTopicObj['url'] = baseURL + resultArray['exerciseURL']};

        topicObj['moduleURL'] =baseURL + topicObj['moduleURL'];
        topicObj['exerciseURL']= baseURL + topicObj['exerciseURL'];

        return topicObj;
    }
    return value;
}

function replaceTypeValue(value) {
    if (typeValues.hasOwnProperty(value)) {
        return typeValues[value];
    }
    return value;
}

function replaceUsecaseValue(value) {
    if (usecaseValues.hasOwnProperty(value)) {
        return usecaseValues[value]
    }
    return value;
}

// ---------------------------------------------
// Use the API to refresh the parent window when a link is clicked
// ---------------------------------------------
// Inside the iframe (child frame)
function refreshParentWindow() {
    // Send a message to the parent window requesting a refresh
    parent.postMessage({ action: 'refresh' }, '*');
}

// Substitute topic and param2 with values from the external configurations
course = replaceCourseValue(course);
baseURL = baseURL + course[1]; 
console.log("printing " + baseURL);

type = replaceTypeValue(type);
var topicObj = replaceTopicValue(topic);
usecase = replaceUsecaseValue(usecase);
// param2 = replaceParam2Value(param2);

// ---------------------------------------------
// Display values on the page
// ---------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    // HOME LINK
    var homeLink = document.getElementById('courseHome');
    homeLink.textContent = course[0];
    homeLink.href = baseURL; 

    // TOPIC LINK
    if (topic !== null && topic !== undefined) {
        document.getElementById('topic').textContent = topicObj['name'];
        // TOPIC MODULE LINK
        document.getElementById('moduleHome').textContent = 'TOPIC MODULE HOME';
        document.getElementById('moduleHome').href = topicObj['moduleURL'];
        // TOPIC EXERCISE LINK
        document.getElementById('exerciseHome').textContent = 'TOPIC EXERCISE HOME';
        document.getElementById('exerciseHome').href = topicObj['exerciseURL'];
    };

    // TOPIC MODULE LINK


    // TOPIC EXERCISE LINK

    if (type !== null && type !== undefined) {document.getElementById('type').textContent = type[1]};
    if (usecase !== null && usecase !== undefined) {document.getElementById('usecase').textContent = usecase};
    if (pageTitle !== null && pageTitle !== undefined) {document.getElementById('title').textContent = pageTitle};
});
