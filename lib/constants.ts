export type EventItem = {
    title:string;
    image:string;
    slug:string;
    location:string;
    date:string;
    time:string;
}

export const events:EventItem[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "Las Vegas, Nevada",
    date: "May 10-11, 2026",
    time: "9:00 AM - 5:00 PM",
  },
  {
    title: "Web Summit Europe",
    image: "/images/event2.png",
    slug: "web-summit-europe",
    location: "Lisbon, Portugal",
    date: "October 26-29, 2026",
    time: "9:00 AM - 6:00 PM",
  },
  {
    title: "Node.js World Conference",
    image: "/images/event3.png",
    slug: "nodejs-world-conference",
    location: "Amsterdam, Netherlands",
    date: "June 15-16, 2026",
    time: "8:30 AM - 4:30 PM",
  },
  {
    title: "DevOps Days NYC",
    image: "/images/event4.png",
    slug: "devops-days-nyc",
    location: "New York City, New York",
    date: "April 20-21, 2026",
    time: "8:00 AM - 5:00 PM",
  },
  {
    title: "TypeScript Hackathon 2026",
    image: "/images/event5.png",
    slug: "typescript-hackathon",
    location: "San Francisco, California",
    date: "July 8-10, 2026",
    time: "9:00 AM - 9:00 PM",
  },
  {
    title: "JavaScript Summit",
    image: "/images/event6.png",
    slug: "javascript-summit",
    location: "Berlin, Germany",
    date: "September 1-2, 2026",
    time: "10:00 AM - 6:00 PM",
  },
];
