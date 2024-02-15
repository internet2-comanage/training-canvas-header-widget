// ---------------------------------------------
// Define mappings for the parameters
// ---------------------------------------------
// The high-level topics. See README file for more details.
// Includes the path to the related module and exercise landing pages. [name, module link, exercise link]
var topicValues = {
    'r-day0': {name: 'Preparation for DAY ONE', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/Day1.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-day1': {name: 'DAY ONE', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/Day1.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-day1.5': {name: 'Preparation for DAY TWO', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/Day2.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-day2': {name: 'DAY TWO', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/Day2.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-1start': {name: '1 | Getting Started', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/1-GettingStarted.png?raw=true', moduleURL: '/pages/201-dot-0-installing-comanage', exerciseURL: '/pages/201-dot-0-installing-comanage'},
    'r-2people': {name: '2. Modeling People in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/2-People.png?raw=true', moduleURL: '/pages/310-dot-0-modeling-people', exerciseURL: '/pages/people-connect-a-source'},
    'r-3orgs': {name: '3. Modeling Organizations in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/3-Structure.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-4id': {name: '3. Modeling Organizations in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/4-IDsAndAuth.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-5enroll': {name: '3. Modeling Organizations in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/5-Enrollment.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-6prov': {name: '3. Modeling Organizations in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/6-Provisioners.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-7offbd': {name: '3. Modeling Organizations in COmanage', wayfinding: 'https://github.internet2.edu/InCommon-Training/comanage-files/blob/master/registry/course-images/wayfinding/7-Offboarding.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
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
