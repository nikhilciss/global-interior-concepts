export type Status =
  "approved" | "pending" | "rejected" | "suspended" | "inactive" | "draft";
export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  active: boolean;
  order: number;
  parent?: string;
}
export interface Vendor {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  location: string;
  description: string;
  categories: string[];
  areas: string;
  status: Status;
  cover: string;
  logo: string;
  website: string;
  contact: string;
  password: string;
  created: string;
}
export interface Design {
  id: string;
  slug: string;
  title: string;
  vendorId: string;
  categoryId: string;
  image: string;
  gallery: string[];
  location: string;
  style: string;
  type: string;
  materials: string;
  finishes: string;
  specifications: string;
  dimensions: string;
  description: string;
  status: Status;
  featured: boolean;
  views: number;
  created: string;
  reason?: string;
  subcategory?: string;
}
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  active: boolean;
  created: string;
}
export interface Message {
  id: string;
  sender: string;
  body: string;
  date: string;
}
export interface Enquiry {
  id: string;
  designId: string;
  vendorId: string;
  customerId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  requirements: string;
  status: string;
  date: string;
  messages: Message[];
}
export interface Banner {
  id: string;
  heading: string;
  description: string;
  image: string;
  cta: string;
  link: string;
  active: boolean;
  order: number;
}
export interface Session {
  role: "customer" | "vendor" | "admin";
  id: string;
  name: string;
  email: string;
}
export interface Store {
  version: number;
  vendors: Vendor[];
  designs: Design[];
  categories: Category[];
  customers: Customer[];
  enquiries: Enquiry[];
  banners: Banner[];
  cms: Record<string, string>;
  saved: string[];
  session: Session | null;
  readNotifications: string[];
  newsletter: string[];
  settings: { name: string; email: string };
}
export const categoryNames = [
  "Kitchen",
  "Wardrobes",
  "TV Consoles",
  "Sofas",
  "Beds",
  "Dining",
  "Appliances",
  "Living Room",
  "Bedroom",
  "Office",
  "Home Decoration",
  "Lighting",
  "Bathroom",
  "Outdoor Furniture",
];
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const categoryImages = [
  "kitchens",
  "wardrobes",
  "tv-consoles",
  "sofas",
  "beds",
  "dining",
  "appliances",
  "living-rooms",
  "bedrooms",
  "offices",
  "decoration",
  "lighting",
  "bathrooms",
  "outdoor",
];
export const categories: Category[] = categoryNames.map((name, i) => ({
  id: slugify(name),
  name,
  image: `/images/${categoryImages[i]}/01.webp`,
  description: `Considered ${name.toLowerCase()} designs. Explore thoughtful proportions, honest materials and beautifully crafted details from our independent design community.`,
  active: true,
  order: i,
}));
const names = [
  "Global Interior Concepts",
  "Maison Atelier Interiors",
  "Form & Oak Studio",
  "Aura Living Designs",
  "Terra Contemporary",
  "Luxe Habitat Studio",
  "Urban Nest Furniture",
  "Nordic Craft Interiors",
  "Casa Meridian",
  "Aurelia Design Collective",
];
const cities = [
  "Dubai, UAE",
  "Paris, France",
  "Bengaluru, India",
  "Singapore",
  "London, UK",
  "Mumbai, India",
  "New York, USA",
  "Copenhagen, Denmark",
  "Milan, Italy",
  "Dubai, UAE",
];
export const vendors: Vendor[] = names.map((name, i) => ({
  id: `v${i + 1}`,
  name,
  slug: slugify(name),
  email: i === 1 ? "vendor@demo.example" : `studio@${slugify(name)}.example`,
  password: "Demo@123",
  phone: `+971 50 555 ${String(1100 + i)}`,
  location: cities[i],
  description: `${name} brings a considered perspective to contemporary interiors. Our studio balances architectural clarity with tactile materials, creating spaces that feel personal, enduring and effortlessly lived in. From early concepts to the final detail, we work closely with each client.`,
  categories: [categories[i % 14].id, "living-room", "kitchen"],
  areas: "International projects · Residential & hospitality",
  status: "approved",
  cover: `/images/hero/${["living", "kitchen", "bedroom", "hospitality", "furniture"][i % 5]}.webp`,
  logo: `/images/vendors/logo-${i + 1}.svg`,
  website: `https://${slugify(name)}.example`,
  contact: [
    "Aria Mehta",
    "Camille Laurent",
    "Arjun Rao",
    "Mei Tan",
    "Oliver Reed",
    "Ananya Shah",
    "James Park",
    "Freja Nielsen",
    "Sofia Rossi",
    "Leila Mansour",
  ][i],
  created: "2026-09-12",
}));
const titles = [
  [
    "Aurelia Marble Kitchen",
    "Nordic Oak Kitchen",
    "The Olive Kitchen",
    "The Oak Atelier",
    "The Atelier Kitchen",
  ],
  [
    "Terra Walnut Wardrobe",
    "The Dressing Suite",
    "Oak & Linen Storage",
    "The Quiet Wardrobe",
    "Meridian Walk-in",
  ],
  [
    "The Linear Console",
    "Walnut Media Wall",
    "Stone & Sound",
    "The Floating Collection",
    "Contour Media Studio",
  ],
  [
    "Luna Modular Sofa",
    "Maison Contemporary Lounge",
    "The Cloud Sectional",
    "Sculpted Comfort",
    "The Solstice Sofa",
  ],
  [
    "The Linen Bed",
    "Aurelia Upholstered Bed",
    "Walnut Platform Collection",
    "Serene Sleep Collection",
    "The Haven Bed",
  ],
  [
    "The Heritage Dining Collection",
    "Gather in Oak",
    "Travertine Table Stories",
    "The Sunday Table",
    "Sculptural Dining",
  ],
  [
    "The Integrated Kitchen",
    "Everyday Precision",
    "Built-in Living",
    "The Culinary Suite",
    "Contemporary Essentials",
  ],
  [
    "The Ivory Residence",
    "The Meridian Living Collection",
    "The Urban Retreat",
    "Quiet Luxury Residence",
    "The Warm Minimalist",
  ],
  [
    "Solstice Master Bedroom",
    "The Linen Retreat",
    "A Room for Stillness",
    "The Dawn Suite",
    "The Sandstone Bedroom",
  ],
  [
    "The Executive Workspace",
    "Oak Studio Office",
    "The Creative Workplace",
    "The Focus Collection",
    "Workspace in Balance",
  ],
  [
    "Objects of Meaning",
    "The Curated Home",
    "Sculptural Reflections",
    "Handcrafted Details",
    "The Art of Stillness",
  ],
  [
    "Opulent Lighting Collection",
    "The Arc Pendant",
    "Light in Sculpture",
    "The Halo Collection",
    "Amber Light Studio",
  ],
  [
    "The Travertine Sanctuary",
    "Stone & Steam",
    "The Bathing Ritual",
    "Calm in Marble",
    "The Wellness Suite",
  ],
  [
    "The Serenity Outdoor Collection",
    "The Garden Lounge",
    "Terrace in Teak",
    "Alfresco Living",
    "The Courtyard Collection",
  ],
];
export const designs: Design[] = categories.flatMap((c, ci) =>
  Array.from({ length: 5 }, (_, j) => {
    let n = ci * 5 + j;
    const imageIndex = ci === 0 ? [3, 2, 5, 1, 4][j] : j + 1;
    return {
      id: `d${n + 1}`,
      slug: slugify(titles[ci][j]),
      title: titles[ci][j],
      vendorId: `v${(n % 10) + 1}`,
      categoryId: c.id,
      image: `/images/${categoryImages[ci]}/${String(imageIndex).padStart(2, "0")}.webp`,
      gallery: [
        `/images/${categoryImages[ci]}/${String(imageIndex).padStart(2, "0")}.webp`,
        `/images/${categoryImages[ci]}/${String(((j + 1) % 5) + 1).padStart(2, "0")}.webp`,
        `/images/${categoryImages[ci]}/${String(((j + 2) % 5) + 1).padStart(2, "0")}.webp`,
      ],
      location: cities[n % 10],
      style:
        ci === 0
          ? [
              "Modern Luxury",
              "Scandinavian",
              "Contemporary",
              "Contemporary",
              "Minimalist",
            ][j]
          : [
              "Contemporary",
              "Minimalist",
              "Scandinavian",
              "Modern Luxury",
              "Japandi",
            ][j],
      type: [0, 1, 2, 7, 8, 9, 12].includes(ci)
        ? "Interior project"
        : "Furniture collection",
      materials:
        ci === 0
          ? [
              "Calacatta marble, walnut & brushed brass",
              "Pale oak, limestone & natural linen",
              "Painted oak, cream stone & nickel",
              "Natural oak, ivory quartz & bronze",
              "Walnut, limestone & brushed metal",
            ][j]
          : [
              "Natural oak, limestone & linen",
              "Walnut, brushed brass & marble",
              "Travertine, wool & solid oak",
              "Calacatta marble & bronze",
              "Ash wood, stone & natural textiles",
            ][j],
      finishes: "Hand-finished wood · Honed natural stone · Brushed metal",
      specifications:
        "Made to measure. Sustainable materials and bespoke finishes available on consultation.",
      dimensions: "Custom dimensions available",
      description: `${titles[ci][j]} is an exploration of light, proportion and material. Natural textures meet clean architectural lines in a palette of warm neutrals. Each element is carefully selected to create a welcoming space that feels as beautiful as it is functional. Discuss bespoke options and project requirements directly with the studio.`,
      status: "approved" as Status,
      featured: n % 6 === 0,
      views: 360 + n * 37,
      created: `2026-11-${String(28 - (n % 27)).padStart(2, "0")}`,
    };
  }),
);
const customerNames = [
  "Alex Morgan",
  "Priya Sharma",
  "Daniel Chen",
  "Emma Wilson",
  "Rohan Kapoor",
  "Sophie Martin",
  "Omar Hassan",
  "Mia Thompson",
  "Liam Anderson",
  "Isabella Rossi",
  "Noah Kim",
  "Ava Patel",
  "Lucas Brown",
  "Amelia Davis",
  "Ethan Lee",
];
export const customers: Customer[] = customerNames.map((name, i) => ({
  id: `c${i + 1}`,
  name,
  email: i === 0 ? "customer@demo.example" : `${slugify(name)}@demo.example`,
  phone: `+91 98765 ${String(43000 + i)}`,
  password: "Demo@123",
  active: true,
  created: "2026-10-15",
}));
export const enquiries: Enquiry[] = Array.from({ length: 25 }, (_, i) => {
  const d = designs[(i * 3 + 1) % 70];
  const c = customers[i % 15];
  return {
    id: `e${i + 1}`,
    designId: d.id,
    vendorId: d.vendorId,
    customerId: c.id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    message:
      "We are planning a new home and love this design. Could you share your approach, available finishes and an indicative project timeline?",
    requirements:
      "A considered contemporary home, approximately 180 m². Planning to begin in the next three months.",
    status: ["Submitted", "Viewed", "Responded", "In Discussion", "Closed"][
      i % 5
    ],
    date: `2026-11-${String(28 - i).padStart(2, "0")}`,
    messages:
      i < 10
        ? [
            {
              id: `m${i}a`,
              sender: "customer",
              body: "I love the natural materials in this project. Is a consultation available next week?",
              date: "2026-11-28T09:30:00",
            },
            {
              id: `m${i}b`,
              sender: "vendor",
              body: "Thank you for your interest. We would be delighted to discuss your home. Please share your preferred day and a floor plan if available.",
              date: "2026-11-28T10:15:00",
            },
          ]
        : [],
  };
});
export const banners: Banner[] = [
  [
    "Extraordinary spaces.\nEndless inspiration.",
    "A world of considered interiors, remarkable furniture and the people who bring them to life.",
    "living",
  ],
  [
    "The heart of\na beautiful home.",
    "Explore exceptional kitchens designed for the way you live.",
    "kitchen",
  ],
  [
    "A little room\nfor extraordinary.",
    "Discover bedrooms that bring a new sense of calm.",
    "bedroom",
  ],
  [
    "A different\npoint of view.",
    "Meet the studios shaping spaces around the world.",
    "hospitality",
  ],
  [
    "Objects with\na lasting presence.",
    "Explore furniture collections with character and purpose.",
    "furniture",
  ],
].map(([heading, description, img], i) => ({
  id: `b${i}`,
  heading,
  description,
  image: `/images/hero/${img}.webp`,
  cta: "Explore designs",
  link: i === 1 ? "/category/kitchen" : "/explore",
  active: true,
  order: i,
}));
export const faqs = [
  [
    "What is Global Interior Concepts?",
    "A discovery marketplace connecting customers with independent interior designers, furniture brands and creative studios around the world.",
  ],
  [
    "Can I purchase furniture here?",
    "Discover collections and contact their makers directly for specifications and a quote. This demonstration does not process orders or payments.",
  ],
  [
    "How do I contact a designer?",
    "Open any design and select Contact Designer. Your enquiry is sent to that studio’s demo inbox.",
  ],
  [
    "Is it free to explore?",
    "Yes. Browse projects, explore collections and send enquiries as a guest.",
  ],
  [
    "How do I join as a vendor?",
    "Complete the Become a Vendor form. Your application will be reviewed by the marketplace administrator.",
  ],
  [
    "When will my designs appear?",
    "Submitted designs become visible after admin approval and while your vendor account remains approved.",
  ],
  [
    "Are the projects and businesses real?",
    "This is a fictional, locally stored demonstration. Vendor identities, analytics and projects are sample content.",
  ],
  [
    "Where is my data stored?",
    "All interactions remain in this browser’s localStorage. Reset Demo Data in admin settings restores the original sample.",
  ],
];
export const cms: Record<string, string> = {
  about:
    "Good design brings us together.\n\nGlobal Interior Concepts connects extraordinary ideas with the people who make them possible. We are a global discovery platform for independent studios, furniture makers and interior specialists.\n\nWe believe the most meaningful spaces begin with a conversation. Explore a considered collection of projects from diverse creative voices, find a studio that shares your vision, and start something remarkable.",
  contact:
    "Let’s start a conversation.\n\nFor marketplace support, vendor partnerships or general questions, send our team a message using the form below.\n\nhello@globalinteriorconcepts.example\nDubai · London · Design without borders",
  "how-it-works":
    "From inspiration to connection.\n\nDiscover interiors and furniture that speak to you. Explore the details, materials and people behind every project. Save your favourites and connect directly with your preferred studio. Discuss your brief, timeline and budget in a personal conversation.",
  "privacy-policy":
    "Your privacy matters.\n\nThis frontend demonstration stores submitted information only in your browser’s localStorage. No data is sent to a server or third-party authentication provider. Images you upload are stored as compressed browser data.\n\nYou can clear all demonstration records using Reset Demo Data. Production privacy terms and retention policies must be established before public operation.",
  "terms-and-conditions":
    "Terms of this demonstration.\n\nGlobal Interior Concepts is presented as a fictional discovery marketplace. All accounts, studios, enquiries and analytics are demonstration content. No purchase, payment or binding service contract is made through this application.\n\nContact actions create locally stored sample enquiries. Production use requires independently agreed vendor terms and applicable legal policies.",
  help: "How can we help?\n\nBrowse our frequently asked questions or send our support team an enquiry. To explore every role, use the Demo access menu. Each demonstration account comes prefilled.\n\nIf a listing is missing, check that its design and vendor are approved. For a fresh start, use Reset Demo Data in Admin Settings.",
  testimonials:
    "“A thoughtful way to discover studios whose work truly resonates.” — Alex Morgan, Dubai\n\n“The material details made it so much easier to explain our vision.” — Priya Sharma, Mumbai\n\n“An inspiring global perspective, with a personal connection.” — Daniel Chen, Singapore\n\n“A considered collection of remarkable talent.” — Emma Wilson, London\n\n“We found a studio that understood our home.” — Rohan Kapoor, Bengaluru\n\n“Beautiful discovery, meaningful conversations.” — Sophie Martin, Paris",
};
export function createSeed(): Store {
  return JSON.parse(
    JSON.stringify({
      version: 1,
      vendors,
      designs,
      categories,
      customers,
      enquiries,
      banners,
      cms,
      saved: [],
      session: null,
      readNotifications: [],
      newsletter: [],
      settings: {
        name: "Global Interior Concepts",
        email: "hello@globalinteriorconcepts.example",
      },
    }),
  );
}
