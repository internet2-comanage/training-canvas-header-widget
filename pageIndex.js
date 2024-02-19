// ---------------------------------------------
// Define mappings for the parameters
// ---------------------------------------------
// The high-level topics. See README file for more details.
// Includes the path to the related module and exercise landing pages. [name, module link, exercise link]
var pageValue = {
  'r0.1.0preday1': {course: 'registry', topic: 'r-preday1', type: 'overview', usecase: 'a', title: 'Preparation for DAY ONE'},
  'r0.1day1': {course: 'registry', topic: 'r-day1', type: 'overview', usecase: 'a', title: 'Workshop DAY ONE'},
  'r0.2.0preday2': {course: 'registry', topic: 'r-preday2', type: 'overview', usecase: 'a', title: 'Preparation for DAY TWO'},
  'r0.2day2': {course: 'registry', topic: 'r-day2', type: 'overview', usecase: 'a', title: 'Workshop DAY TWO'},
  'r1..start': {course: 'registry', topic: 'r-1start', type: 'overview', usecase: 'a', title: 'TOPIC: 1 | GETTING STARTED'},
  'r1.1.0': {course: 'registry', topic: 'r-1start', type: 'overview', usecase: 'a', title: '1.1 Getting to Know COmanage'},
  'r1.1.1': {course: 'registry', topic: 'r-1start', type: 'module', usecase: 'a', title: '1.1.1 User Lifecycle Management'},
  'r1.1.2': {course: 'registry', topic: 'r-1start', type: 'module', usecase: 'a', title: '1.1.2 COmanage capabilities'},
  'r1.1.3': {course: 'registry', topic: 'r-1start', type: 'module', usecase: 'a', title: '1.1.3 Why are you considering COmanage'},
  'r1.1.4': {course: 'registry', topic: 'r-1start', type: 'module', usecase: 'a', title: '1.1.4 The structure of COmanage'},
  'r1.2.0': {course: 'registry', topic: 'r-1start', type: 'overview', usecase: 'a', title: '1.2 Installing COmanage Using Docker Images'},
  'r1.2.1': {course: 'registry', topic: 'r-1start', type: 'exercise', usecase: 'a', title: '1.2.1 Installation Prep'},
  'r1.2.2': {course: 'registry', topic: 'r-1start', type: 'exercise', usecase: 'a', title: '1.2.2 Registry Variables'},
  'r1.2.3': {course: 'registry', topic: 'r-1start', type: 'exercise', usecase: 'a', title: '1.2.3 Deploy COmanage'},
  'r1.2.4': {course: 'registry', topic: 'r-1start', type: 'exercise', usecase: 'a', title: '1.2.4 First Sign In'},
  'r2..people': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: 'TOPIC: 2 | PEOPLE'},
  'r2.0': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2. Modeling People in COmanage'},
  'r2.1': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2.1 The CO Person Object'},
  'r2.2': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2.2 The Org Identity Object'},
  'r2.3': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2.3 The Org Identity Source Object'},
  'r2.4': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2.4 Pipelines: Org Identities to CO Persons'},
  'r2.5': {course: 'registry', topic: 'r-2people', type: 'overview', usecase: 'a', title: '2.5 Applications to your Use Cases'},
  'r3..orgs': {course: 'registry', topic: 'r-3orgs', type: 'overview', usecase: 'a', title: 'TOPIC: 3 | STRUCTURE'},
  'r3.0': {course: 'registry', topic: 'r-3orgs', type: 'overview', usecase: 'a', title: '2.0 Modeling People in COmanage'},
  'r4..id': {course: 'registry', topic: 'r-4id', type: 'overview', usecase: 'a', title: 'TOPIC: 4 | IDs and AUTHORIZATION'},
  'r4.0': {course: 'registry', topic: 'r-4id', type: 'module', usecase: 'a', title: '4. Identifiers and Authenticators'},
  'r5..enroll': {course: 'registry', topic: 'r-5enroll', type: 'overview', usecase: 'a', title: 'TOPIC: 5 | ENROLLMENT WORKFLOWS'},
  'r5.0': {course: 'registry', topic: 'r-5enroll', type: 'module', usecase: 'a', title: '5. Enrollment Flows'},
  'r6..prov': {course: 'registry', topic: 'r-6prov', type: 'overview', usecase: 'a', title: 'TOPIC: 6 | PROVISIONING'},
  'r6.0': {course: 'registry', topic: 'r-6prov', type: 'module', usecase: 'a', title: '6. Provisioning'},
  'r7..offbd': {course: 'registry', topic: 'r-7offbd', type: 'overview', usecase: 'a', title: 'TOPIC: 7 | OFBOARDING'},
  'r7.0': {course: 'registry', topic: 'r-7offbd', type: 'module', usecase: 'a', title: '6. Offboarding Policies'},
}