import gymMembershipImage from "../assets/gym-membership-system.png";
import aarogyaDrishtiImage from "../assets/aarogya-drishti.jpeg";

export const projects = [
  {
    number: "01",
    slug: "gym-membership",
    aliases: ["gym-membership-system"],
    title: "Gym Membership System",
    type: "Solo Project",
    featured: true,
    accent: "violet",
    preview: "gym",
    image: gymMembershipImage,
    imageAlt: "Gym fitness website preview",
    description:
      "Developed a Gym Membership Management System to manage gym members, membership plans, and registration details. Created a user-friendly interface to make gym management easier and more organized.",
    problemStatement:
      "Member information, membership plans, and registration details need to be organized in a clear, user-friendly way.",
    objective:
      "Make gym membership management easier by bringing member, plan, and registration details into an organized interface.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    technologyNote: "",
    features: [
      "Manage gym member details",
      "Organize membership plans",
      "Record registration details",
      "User-friendly gym management interface",
    ],
    workflow: [
      "Manage gym member details",
      "Organize membership plans",
      "Record registration details",
    ],
    challengesFaced: "",
    whatILearned: "",
    bannerImage: gymMembershipImage,
    screenshots: [
      { src: gymMembershipImage, alt: "Gym fitness website landing page", caption: "Fitness landing page" },
      { src: null, alt: "Replace with a Gym Membership System screenshot", caption: "Screenshot 02" },
      { src: null, alt: "Replace with a Gym Membership System screenshot", caption: "Screenshot 03" },
    ],
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    number: "02",
    slug: "aarogya-drishti",
    aliases: [],
    title: "Aarogya Drishti",
    type: "Healthcare screening concept",
    featured: true,
    accent: "cyan",
    preview: "healthcare",
    image: aarogyaDrishtiImage,
    imageAlt: "Aarogya Drishti healthcare sign-in concept",
    description:
      "A healthcare screening project concept focused on oral health screening workflows, from patient registration and image capture through review and referral.",
    problemStatement:
      "This concept explores how patient registration, image capture, screening review, and referrals can be presented as one clear oral-health workflow.",
    objective:
      "Demonstrate the described screening steps, including an AI-assisted screening demonstration, while keeping doctor review and referral in the workflow.",
    technologies: [],
    technologyNote:
      "Add only technologies used by the implemented screening workflow in src/data/projects.js.",
    features: [
      "Patient registration",
      "Image capture and image quality checking",
      "AI-assisted screening demonstration",
      "Doctor review and referral workflow",
    ],
    workflow: [
      "Patient registration",
      "Image capture",
      "Image quality checking",
      "AI-assisted screening demonstration",
      "Doctor review",
      "Referral workflow",
    ],
    challengesFaced: "",
    whatILearned: "",
    disclaimer:
      "The AI-assisted screening is a demonstration only; it is not medically validated and does not provide a clinical diagnosis.",
    bannerImage: aarogyaDrishtiImage,
    screenshots: [
      { src: aarogyaDrishtiImage, alt: "Aarogya Drishti healthcare sign-in interface", caption: "Healthcare sign-in interface" },
      { src: null, alt: "Replace with an Aarogya Drishti screenshot", caption: "Screenshot 02" },
      { src: null, alt: "Replace with an Aarogya Drishti screenshot", caption: "Screenshot 03" },
    ],
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    number: "03",
    slug: "multi-agent",
    aliases: ["multi-agent-customer-support-desk"],
    title: "Multi-Agent Customer Support Desk",
    type: "Support workflow project",
    featured: false,
    accent: "emerald",
    preview: "support",
    image: null,
    imageAlt: "",
    description:
      "A customer support project designed to organize customer queries and support workflows with multi-agent functionality.",
    problemStatement:
      "Customer queries and support workflows need structure so they can be organized around multi-agent functionality.",
    objective:
      "Organize customer queries and support workflows using the multi-agent functionality described for this project.",
    technologies: [],
    technologyNote:
      "Add only the backend, database, and AI integrations present in the actual implementation.",
    features: [
      "Organize customer queries",
      "Structure customer support workflows",
      "Multi-agent functionality",
    ],
    workflow: [
      "Customer queries",
      "Organize support workflows",
      "Multi-agent functionality",
    ],
    challengesFaced: "",
    whatILearned: "",
    bannerImage: null,
    screenshots: [
      { src: null, alt: "Replace with a customer support desk screenshot", caption: "Screenshot 01" },
      { src: null, alt: "Replace with a customer support desk screenshot", caption: "Screenshot 02" },
      { src: null, alt: "Replace with a customer support desk screenshot", caption: "Screenshot 03" },
    ],
    liveDemoUrl: null,
    githubUrl: null,
  },
  {
    number: "04",
    slug: "other-side",
    aliases: ["other-side-open-a-new-world"],
    title: "Other Side — Open a New World",
    type: "Project",
    featured: false,
    accent: "orange",
    preview: "other-side",
    image: null,
    imageAlt: "",
    description:
      "Project purpose and features will be added here. Edit this description in src/data/projects.js when the details are ready.",
    problemStatement: "",
    objective: "",
    technologies: [],
    technologyNote: "Add the technologies used by this project when they are confirmed.",
    features: [],
    workflow: [],
    challengesFaced: "",
    whatILearned: "",
    bannerImage: null,
    screenshots: [
      { src: null, alt: "Replace with an Other Side project screenshot", caption: "Screenshot 01" },
      { src: null, alt: "Replace with an Other Side project screenshot", caption: "Screenshot 02" },
      { src: null, alt: "Replace with an Other Side project screenshot", caption: "Screenshot 03" },
    ],
    liveDemoUrl: null,
    githubUrl: null,
  },
];
