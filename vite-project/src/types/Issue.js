// This is just a JSDoc type for documentation and editor support.
// It won’t throw errors in plain JavaScript.

 /**
  * @typedef {Object} Issue
  * @property {string} id
  * @property {string} reportId
  * @property {string} title
  * @property {string} description
  * @property {'infrastructure' | 'sanitation' | 'safety' | 'environment' | 'transportation'} category
  * @property {'new' | 'pending' | 'completed' | 'inverted'} status
  * @property {'low' | 'medium' | 'high' | 'critical'} priority
  * @property {{lat: number, lng: number, address: string, zone: string}} location
  * @property {string} reportedBy
  * @property {string} [assignedTo]
  * @property {Date} createdAt
  * @property {Date} updatedAt
  * @property {Date} deadline
  * @property {string[]} [images]
  * @property {{phone: string, email: string}} reporterContact
  * @property {string} [audioDescription]
  */

 // Example usage (remove if you don’t need a sample object):
 const exampleIssue = {
   id: "issue-1",
   reportId: "RPT-0001",
   title: "Pothole on main road",
   description: "Big pothole near the bus stop",
   category: "infrastructure",
   status: "new",
   priority: "high",
   location: {
     lat: 12.9716,
     lng: 77.5946,
     address: "Main Street",
     zone: "Zone A"
   },
   reportedBy: "John Doe",
   reporterContact: {
     phone: "(555) 123-4567",
     email: "john.doe@email.com"
   },
   createdAt: new Date(),
   updatedAt: new Date(),
   deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days later
 };

 export default exampleIssue;
