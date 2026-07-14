// Curated sample data (a "concierge MVP" dataset).
// Every opportunity has the same shape, so when we later replace this
// file with live API results, the rest of the app won't change.
//   cost: 0 means free; otherwise price in US dollars
//   format: "online" or "in-person"
//   tags: lowercase topics used to match against the user's profile

export const OPPORTUNITIES = [
  {
    id: "ai-health-hackathon",
    title: "AI in Healthcare Hackathon",
    type: "hackathon",
    format: "online",
    location: "Online (Devpost)",
    date: "2026-08-15",
    cost: 0,
    url: "https://devpost.com/hackathons",
    tags: ["ai", "healthcare", "medical imaging"],
    description:
      "Build an AI prototype that solves a real clinical problem. Teams welcome beginners; clinicians are especially valued for domain knowledge.",
  },
  {
    id: "productcon-online",
    title: "ProductCon: The Product Management Conference",
    type: "conference",
    format: "online",
    location: "Online (livestream)",
    date: "2026-09-17",
    cost: 0,
    url: "https://productschool.com/productcon",
    tags: ["product management", "ai", "career"],
    description:
      "Free livestreamed talks from product leaders at major tech companies. A fast way to learn how working PMs think and speak.",
  },
  {
    id: "hlth-2026",
    title: "HLTH 2026",
    type: "conference",
    format: "in-person",
    location: "Las Vegas, USA",
    date: "2026-10-18",
    cost: 1750,
    url: "https://www.hlth.com",
    tags: ["healthcare", "ai", "networking"],
    description:
      "One of the largest health innovation conferences in the world. Expensive, but unmatched for meeting health-tech founders and product teams.",
  },
  {
    id: "rsna-annual",
    title: "RSNA Annual Meeting (Radiology & Imaging AI)",
    type: "conference",
    format: "in-person",
    location: "Chicago, USA",
    date: "2026-11-29",
    cost: 900,
    url: "https://www.rsna.org",
    tags: ["medical imaging", "healthcare", "ai", "ultrasound"],
    description:
      "The world's biggest medical imaging conference, with a large AI showcase. Directly bridges your imaging background and AI product work.",
  },
  {
    id: "siim-webinar",
    title: "SIIM Webinar: AI in Imaging Workflows",
    type: "webinar",
    format: "online",
    location: "Online",
    date: "2026-08-06",
    cost: 0,
    url: "https://siim.org",
    tags: ["medical imaging", "ai", "healthcare"],
    description:
      "The Society for Imaging Informatics in Medicine runs regular sessions on how AI tools actually get deployed in hospitals.",
  },
  {
    id: "ai-pm-webinar",
    title: "Intro to AI Product Management (free webinar)",
    type: "webinar",
    format: "online",
    location: "Online",
    date: "2026-07-30",
    cost: 0,
    url: "https://productschool.com",
    tags: ["product management", "ai", "career"],
    description:
      "A beginner-friendly walkthrough of what AI PMs do day to day, and how the role differs from classic product management.",
  },
  {
    id: "toronto-healthtech-meetup",
    title: "Health Tech Innovators Meetup",
    type: "meetup",
    format: "in-person",
    location: "Toronto, Canada",
    date: "2026-08-20",
    cost: 0,
    url: "https://www.meetup.com",
    tags: ["healthcare", "networking", "ai"],
    description:
      "Monthly meetup of clinicians, engineers, and product folks building health-tech. Low pressure, great for first networking steps.",
  },
  {
    id: "women-in-product",
    title: "Women in Product: Community Meetup",
    type: "meetup",
    format: "online",
    location: "Online",
    date: "2026-09-03",
    cost: 0,
    url: "https://womenpm.org",
    tags: ["product management", "networking", "career"],
    description:
      "Global community meetup with breakout rooms for career changers. Known for being welcoming to people from non-tech backgrounds.",
  },
  {
    id: "medtech-challenge",
    title: "MedTech Innovation Challenge",
    type: "competition",
    format: "online",
    location: "Online",
    date: "2026-10-01",
    cost: 0,
    url: "https://devpost.com/hackathons",
    tags: ["healthcare", "medical imaging", "ai"],
    description:
      "Pitch-style competition: submit a product concept (no code required) that improves patient care. Judged like a real product review.",
  },
  {
    id: "cloud-health-workshop",
    title: "Cloud Healthcare AI Hands-On Workshop",
    type: "workshop",
    format: "online",
    location: "Online",
    date: "2026-09-24",
    cost: 25,
    url: "https://cloud.google.com/healthcare-api",
    tags: ["ai", "healthcare", "data"],
    description:
      "Guided, hands-on session using real (de-identified) medical data with cloud AI tools. Technical, but designed for newcomers.",
  },
  {
    id: "tech-career-fair",
    title: "Break Into Tech: Virtual Career Fair",
    type: "career fair",
    format: "online",
    location: "Online",
    date: "2026-09-10",
    cost: 0,
    url: "https://www.eventbrite.com",
    tags: ["career", "networking", "product management"],
    description:
      "Virtual booths from companies hiring career changers, including associate PM and health-tech roles. Bring a polished resume.",
  },
  {
    id: "aium-webinar-series",
    title: "AIUM Ultrasound Webinar Series",
    type: "webinar",
    format: "online",
    location: "Online",
    date: "2026-08-27",
    cost: 0,
    url: "https://www.aium.org",
    tags: ["ultrasound", "medical imaging", "clinical education", "healthcare"],
    description:
      "The American Institute of Ultrasound in Medicine runs regular clinical webinars — relevant whether you aim for applications, education, or product roles in ultrasound.",
  },
  {
    id: "pm-coffee-chats",
    title: "Healthcare PM Virtual Coffee Chats",
    type: "networking",
    format: "online",
    location: "Online",
    date: "2026-07-22",
    cost: 0,
    url: "https://lu.ma",
    tags: ["product management", "healthcare", "networking"],
    description:
      "Small-group video chats (4 people, 30 minutes) matching aspiring PMs with people already working in healthcare product roles.",
  },
];
