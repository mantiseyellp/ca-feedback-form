/** Senior Wealth team from clientassociates.com/meet-our-team (used as RM options). */
export const RELATIONSHIP_MANAGERS = [
  "Abhimanyu Nair",
  "Abhishek Khudania",
  "Asheesh Jain",
  "Chatradhar Paritala",
  "Eshan Saxena",
  "Gaurav Sethi",
  "Joseph Mathew",
  "Navdeep Chawla",
  "Nikhil Gupta",
  "Pradeep Sangunni",
  "Rahul Nair",
  "Rishabh Khanna",
  "Sahil Malhotra",
  "Vishal Bajaj",
] as const;

export type RelationshipManager = (typeof RELATIONSHIP_MANAGERS)[number];
