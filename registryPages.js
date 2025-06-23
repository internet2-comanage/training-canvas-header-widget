// ---------------------------------------------
// Define mappings for the parameters
// ---------------------------------------------
// The high-level topics. See README file for more details.
// Includes the path to the related module and exercise landing pages. [name, module link, exercise link]
var topicValues = {
    'r-preday1': {name: 'Preparation for DAY ONE', wayfinding: 'wayfinding/Day1.png?raw=true', wayfindingWt: 'wayfinding-white/Day1.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-day1': {name: 'DAY ONE', wayfinding: 'wayfinding/Day1.png?raw=true', wayfindingWt: 'wayfinding-white/Day1.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-preday2': {name: 'Preparation for DAY TWO', wayfinding: 'wayfinding/Day2.png?raw=true', wayfindingWt: 'wayfinding-white/Day2.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-day2': {name: 'DAY TWO', wayfinding: 'wayfinding/Day2.png?raw=true', wayfindingWt: 'wayfinding-white/Day2.png?raw=true', moduleURL: '/pages/0-intro-workshop-day-0-pre-work-required', exerciseURL: '/pages/0-intro-workshop-day-0-pre-work-required'},
    'r-1start': {name: '1 | Getting Started', wayfinding: 'wayfinding/1-GettingStarted.png?raw=true', wayfindingWt: 'wayfinding-white/1-GettingStarted.png?raw=true', moduleURL: '/pages/201-dot-0-installing-comanage', exerciseURL: '/pages/201-dot-0-installing-comanage'},
    'r-2people': {name: '2 | Modeling People in COmanage', wayfinding: 'wayfinding/2-People.png?raw=true', wayfindingWt: 'wayfinding-white/2-People.png?raw=true', moduleURL: '/pages/310-dot-0-modeling-people', exerciseURL: '/pages/people-connect-a-source'},
    'r-3orgs': {name: '3 | Modeling Organizations in COmanage', wayfinding: 'wayfinding/3-Structure.png?raw=true', wayfindingWt: 'wayfinding-white/3-Structure.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-4id': {name: '4 | ', wayfinding: 'wayfinding/4-IDsAndAuth.png?raw=true', wayfindingWt: 'wayfinding-white/4-IDsAndAuth.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-5enroll': {name: '5 | ', wayfinding: 'wayfinding/5-Enrollment.png?raw=true', wayfindingWt: 'wayfinding-white/5-Enrollment.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-6prov': {name: '6 | ', wayfinding: 'wayfinding/6-Provisioners.png?raw=true', wayfindingWt: 'wayfinding-white/6-Provisioners.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-7offbd': {name: '7 | ', wayfinding: 'wayfinding/7-Offboarding.png?raw=true', wayfindingWt: 'wayfinding-white/7-Offboarding.png?raw=true', moduleURL: '/pages/320-dot-0-modeling-organizations', exerciseURL: ''},
    'r-reference': {name: '8 | ', wayfinding: 'wayfinding/8-Reference.png?raw=true', wayfindingWt: 'wayfinding-white/8-Reference.png?raw=true', moduleURL: '', exerciseURL: '/pages/8-reference'},
    // Add more mappings as needed for topic
};

// The type of resource - exercise or module
var typeValues = {
    'module': {name: 'module', alt: 'Pre-work/learning module', wayfinding: 'wayfinding/MODULE.png?raw=true', wayfindingWt: 'wayfinding-white/MODULE.png?raw=true'},
    'exercise': {name: 'exercise',alt: 'Hands-on Exercise', wayfinding: 'wayfinding/WORKBOOK.png?raw=true', wayfindingWt: 'wayfinding-white/WORKBOOK.png?raw=true'},
    'overview': {name: 'overview', alt: "OVERVIEW", wayfinding: 'wayfinding/OVERVIEW.png?raw=true', wayfindingWt: 'wayfinding-white/OVERVIEW.png?raw=true'},
};

// The use case for the hands-on exercises
var usecaseValues = {
    'e': {
        name: 'Enterprise', 
        alt: 'Enterprise use case', 
        wayfinding: 'wayfinding/Enterprise.png?raw=true',
        wayfindingWt: 'wayfinding-white/Enterprise.png?raw=true'
    },
    'eg': {
        name: 'Enterprise; Guest Registry', 
        alt: 'Enterprise; Guest Registry', 
        wayfinding: 'wayfinding/EntGst.png?raw=true',
        wayfindingWt: 'wayfinding-white/EntGst.png?raw=true'
    },
    'ev': {
        name: 'Enterprise; Virtual Organization', 
        alt: 'Enterprise; Virtual Organization', 
        wayfinding: 'wayfinding/EntVo.png?raw=true',
        wayfindingWt: 'wayfinding-white/EntVo.png?raw=true'
    },
    'g': {
        name: 'Guest Registry', 
        alt: 'Guest Registry', 
        wayfinding: 'wayfinding/Guests.png?raw=true',
        wayfindingWt: 'wayfinding-white/Guests.png?raw=true'
    },
    'gv': {
        name: 'Guest Registry, Virtual Organization', 
        alt: 'Guest Registry, Virtual Organization', 
        wayfinding: 'wayfinding/GstVo.png?raw=true',
        wayfindingWt: 'wayfinding-white/GstVo.png?raw=true'
    },
    'v': {
        name: 'Virtual Organization', 
        alt: 'Virtual Organization', 
        wayfinding: 'wayfinding/VO.png?raw=true',
        wayfindingWt: 'wayfinding-white/VO.png?raw=true'
    },
    'a': {
        name: 'ALL use cases', 
        alt: 'Enterprise; Guest Registry; Virtual Organization', 
        wayfinding: 'wayfinding/ALLuses.png?raw=true',
        wayfindingWt: 'wayfinding-white/ALLuses.png?raw=true'
    },
    'b': {
        name: ' ', 
        alt: ' ', 
        wayfinding: 'wayfinding/BLANK.png?raw=true',
        wayfindingWt: 'wayfinding-white/BLANK.png?raw=true'
    }
};
