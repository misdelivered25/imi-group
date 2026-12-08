import developmentImage from "@/assets/pricing-development.jpg";
import strategyImage from "@/assets/pricing-strategy.jpg";
import mediaImage from "@/assets/div-media.png.asset.json";
import designImage from "@/assets/imi-design-open.jpeg.asset.json";
import cutCeosImage from "@/assets/imi-cut-ceos-dinner.jpeg.asset.json";

export type DivisionProfile = {
  slug: "technologies" | "media" | "design";
  name: string;
  shortName: string;
  positioning: string;
  mission: string;
  image: string;
  imageAlt: string;
  services: string[];
  applications: string[];
};

export const divisionProfiles: DivisionProfile[] = [
  {
    slug: "technologies",
    name: "IMI Technologies",
    shortName: "Technologies",
    positioning: "Technology development and digital solutions for organisations building their next stage of growth.",
    mission: "Build useful digital products and technology solutions for organisations navigating growth and digital transformation.",
    image: developmentImage,
    imageAlt: "Website and digital product layouts on a laptop and mobile phone",
    services: [
      "Software development",
      "Website design and development",
      "Mobile application development",
      "Artificial intelligence solutions",
      "Cybersecurity solutions",
      "Digital transformation",
      "Technology consulting",
      "Business process digitisation",
    ],
    applications: ["Digital customer experiences", "Internal operations and dashboards", "AI-assisted workflows", "Product and service platforms"],
  },
  {
    slug: "media",
    name: "IMI Media",
    shortName: "Media",
    positioning: "Media production, digital communication and marketing that help organisations tell clear, compelling stories.",
    mission: "Produce purposeful media content and manage digital communication that helps organisations connect with their audiences.",
    image: mediaImage.url,
    imageAlt: "Professional media production with a camera and cinematic lighting",
    services: [
      "Photography",
      "Videography",
      "Digital marketing",
      "Social media management",
      "Social media content creation",
      "Digital advertising campaigns",
      "Brand communication",
      "Promotional and corporate media production",
      "Creative campaign development",
    ],
    applications: ["Corporate and executive profiles", "Event and campaign coverage", "Social-first content programmes", "Promotional films and photography"],
  },
  {
    slug: "design",
    name: "IMI Design",
    shortName: "Design",
    positioning: "Graphic design, brand identity and visual communication for businesses, institutions, organisations and individuals.",
    mission: "Create distinctive graphic artwork, visual identities and design assets that make every communication clearer and more memorable.",
    image: designImage.url,
    imageAlt: "IMI Design opening announcement artwork",
    services: [
      "Graphic design",
      "Logo design",
      "Brand identity development",
      "Brand identity systems",
      "Brand redesign and rebranding",
      "Corporate identity design",
      "Poster and flyer design",
      "Brochure and catalogue design",
      "Business card and stationery design",
      "Social media graphic design",
      "Presentation and publication design",
      "Digital artwork and visual compositions",
      "Print-ready graphic artwork",
    ],
    applications: ["New brand and rebrand programmes", "Campaign and event graphics", "Corporate communication assets", "Social and editorial design systems"],
  },
];

export const divisionBySlug = (slug: string) => divisionProfiles.find((division) => division.slug === slug);

export const divisionImages = {
  technologies: developmentImage,
  strategy: strategyImage,
  media: mediaImage.url,
  design: designImage.url,
  campaigns: cutCeosImage.url,
};

export const PIXIESET_PORTFOLIO = "https://imimedia6.pixieset.com/imidesignxcutceos/graphicrebrands/";
export const PIXIESET_COLLECTIONS = [
  { label: "CUT CEOs Graphics", href: "https://imimedia6.pixieset.com/imidesignxcutceos/cutceosgraphics/" },
  { label: "Graphic Rebrands", href: PIXIESET_PORTFOLIO },
  { label: "Standalone Designs", href: "https://imimedia6.pixieset.com/imidesignxcutceos/standalonedesigns/" },
];
