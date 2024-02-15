// ---------------------------------------------
// Define mappings for the parameters
// ---------------------------------------------
// The high-level topics. See README file for more details.
// Includes the path to the related module and exercise landing pages. [name, module link, exercise link]
var topicValues = {
    'r-day0': {name: 'Preparation for DAY ONE', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    //'r-0overview': {name: '0. Getting to Know COmanage', moduleURL: '/pages/101-dot-0-getting-to-know-comanage', exerciseURL: '/pages/101-dot-0-getting-to-know-comanage'},
    'r-1start': {name: '1 | Getting Started', wayfinging: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/1-GettingStarted.png?raw=true' moduleURL: '/pages/201-dot-0-installing-comanage', exerciseURL: '/pages/201-dot-0-installing-comanage'},
    'r-2people': {name: '2. Modeling People in COmanage', moduleURL: '/pages/310-dot-0-modeling-people', exerciseURL: '/pages/people-connect-a-source'},
    'r-3orgs': {name: '3. Modeling Organizations in COmanage', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-nickname': {name: '', moduleURL: '', exerciseURL: ''},
    // Add more mappings as needed for topic
};

// The type of resource - exercise or module
var typeValues = {
    'module': ['module','Pre-work/learning module'],
    'exercise': ['exercise','Hands-on Exercise'],
    'overview': ['overview', "OVERVIEW"],
};

// The use case for the hands-on exercises
var usecaseValues = {
    'e': 'Enterprise',
    'eg': 'Enterprise; Guest Registry',
    'ev': 'Enterprise; Virtual Organization',
    'g': 'Guest Registry',
    'gv': 'Guest Registry, Virtual Organization',
    'v': 'Virtual Organization',
    'a': 'ALL use cases'
};
