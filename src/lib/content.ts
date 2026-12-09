// All site copy lives here. Edit text in this file only.
// Source: current nexushrnepal.com content. Leadership messages are
// paraphrased and should be replaced with the exact wording you want.

export const site = {
  name: "Nexus Human Resource Pvt. Ltd.",
  shortName: "Nexus HR",
  logo: "/images/nexus-hr-logo.png",
  licence:
    "Licensed by the Government of Nepal, Department of Labor and Employment",
  licenceNo: "1463/074/075",
  year: 2026,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Leadership", href: "#leadership" },
  { label: "Our existence", href: "#vision" },
  { label: "Expertise", href: "#expertise" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  headline: "Connecting Nepal's skilled talent with global opportunities.",
};

export const about = {
  headline:
    "Nexus Human Resource Pvt. Ltd. is an executive search and selection recruiter.",
  body:
    "We work for both sides: employers who need people, and candidates who want the right role. We find suitable candidates and sort them into professional, skilled or unskilled categories.",
  tagline: ["Licensed. Ethical.", "Prompt. Professional."],
  pillars: [
    {
      title: "Executive search & selection",
      text: "We act for employers and candidates alike, matching each brief with people who fit the role and the standard it demands.",
    },
    {
      title: "Organized outflow",
      text: "An organised channel for sending Nepalese manpower to the Middle East and worldwide, built on the need for a professionally managed recruitment agency in Nepal.",
    },
    {
      title: "Our policy",
      text: "Raise customer satisfaction by recruiting Nepalese human resources for foreign employers. We aim to fill at least 90% of recruitment demands promptly, in line with the Ministry of Labor and Transport Management of Nepal.",
    },
  ],
};

export type Leader = {
  name: string;
  role: string;
  message: string;
  phone?: string;
  email?: string;
};

export const leaders: Leader[] = [
  {
    name: "Mohan Gautam",
    role: "Chairman",
    message:
      "Started modestly and grew into a pioneer in the recruitment industry.",
  },
  {
    name: "C.P. Gautam",
    role: "Managing Director",
    message:
      "Meeting our targets and supplying specialised, dedicated candidates across sectors.",
  },
  {
    name: "Dato Margali Max",
    role: "Executive Director, Malaysia",
    message:
      "Connecting skilled Nepalese talent with global opportunities through transparent, ethical recruitment.",
    phone: "+61 012206 6746",
    email: "drmax54@yahoo.com",
  },
];

export const existenceIntro =
  "A recognised regional leader in manpower recruitment for foreign companies, built on trust between employees and employers.";

export const existence = [
  {
    title: "Vision",
    tags: ["Regional leader", "Manpower"],
    text: "To be a recognised regional leader in manpower recruitment for foreign companies.",
  },
  {
    title: "Mission",
    tags: ["Qualified", "Well trained"],
    text: "To provide our clients with the most qualified and well-trained candidates.",
  },
  {
    title: "Objective",
    tags: ["Global", "Trust"],
    text: "Global employment for qualified, skilled and dedicated Nepalese workers, building trust between employees and employers.",
  },
];

export const areas = [
  {
    title: "Engineering",
    text: "Skilled engineers matched with leading companies around the world.",
    roles: ["Skilled engineering professionals"],
  },
  {
    title: "Construction workers",
    text: "Construction positions for individuals with or without prior experience.",
    roles: ["Construction labour, experienced or entry level"],
  },
  {
    title: "Hotels & catering",
    text: "Roles across hotels, restaurants and food and beverage operations.",
    roles: ["Cook", "Barman", "Pressman", "Housekeeper", "Room keeper"],
  },
  {
    title: "Supermarket personnel",
    text: "Front-of-house and back-of-house roles for supermarkets and grocery retail.",
    roles: ["Personnel", "Salesmen", "Trolley boys", "Cleaners", "Cashiers", "Butchers"],
  },
];

export const faqs = [
  {
    q: "Is Nexus Human Resource a licensed recruitment agency?",
    a: "Yes. We are licensed by the Government of Nepal, Department of Labor and Employment, under licence no. 1463/074/075.",
  },
  {
    q: "Which sectors do you recruit for?",
    a: "We currently recruit for engineering, construction, hotels and catering, and supermarket personnel, and we expand into new areas based on the demand of our clients.",
  },
  {
    q: "Which countries do you place workers in?",
    a: "We provide an organised channel for Nepalese manpower to the Middle East and to employers worldwide.",
  },
  {
    q: "How quickly can you fill a recruitment demand?",
    a: "We aim to fill at least 90% of recruitment demands promptly, in line with the Ministry of Labor and Transport Management of Nepal.",
  },
  {
    q: "Do you work with candidates as well as employers?",
    a: "Yes. We work for both sides. We find suitable candidates for employers and sort them into professional, skilled or unskilled categories.",
  },
];

// Head office, as listed on the company's Google Business profile.
export const office = {
  name: "Nexus Human Resource Pvt. Ltd.",
  street: "Dhapasi Marg",
  city: "Kathmandu, Bagmati Province 44600",
  country: "Nepal",
  phone: "+977 9869118159",
  mapQuery: "Nexus Human Resource Pvt.Ltd, Dhapasi Marg, Kathmandu 44600, Nepal",
};

export const contactIntro =
  "Got a question? Drop us a message and we'll get back to you as soon as we can.";
