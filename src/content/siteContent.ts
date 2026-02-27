// Centralized business content makes city and brand swaps easy for resale.
export const siteConfig = {
  businessName: "GreenStone Landscaping",
  city: "Fort Collins, Colorado",
  shortCity: "Fort Collins",
  phoneDisplay: "(970) 555-0182",
  phoneHref: "tel:+19705550182",
  serviceArea: "Fort Collins & surrounding communities",
  primaryCta: "Request a Free Estimate"
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const trustIndicators = [
  "Locally owned",
  "Fully insured",
  "Free estimates",
  "Satisfaction guaranteed"
];

export type ServiceIconKey =
  | "sprout"
  | "penTool"
  | "shovel"
  | "wind"
  | "scissors"
  | "layers";

export interface ServiceItem {
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export const services: ServiceItem[] = [
  {
    title: "Lawn Maintenance",
    description: "Scheduled mowing, edging, and care keep your lawn healthy and polished year-round.",
    icon: "sprout"
  },
  {
    title: "Landscape Design",
    description: "Custom layout planning brings structure, curb appeal, and long-term beauty to your yard.",
    icon: "penTool"
  },
  {
    title: "Mulch & Rock Installation",
    description: "Fresh mulch and decorative rock improve drainage, reduce weeds, and elevate your landscape.",
    icon: "shovel"
  },
  {
    title: "Seasonal Yard Cleanup",
    description: "Spring and fall cleanups remove debris and prepare your property for each new season.",
    icon: "wind"
  },
  {
    title: "Tree & Shrub Trimming",
    description: "Precision trimming promotes healthy growth while keeping your property neat and balanced.",
    icon: "scissors"
  },
  {
    title: "Sod Installation",
    description: "Professional sod prep and installation deliver a thick, green lawn with lasting results.",
    icon: "layers"
  }
];

export const aboutHighlights = [
  "Local professionals who understand Fort Collins soil, climate, and seasonal conditions.",
  "Reliable scheduling with clear communication from first call to final walkthrough.",
  "Detail-focused crews that treat every lawn, bed, and border like it is our own.",
  "A team that takes real pride in creating outdoor spaces families enjoy every day."
];

export const portfolioProjects = [
  {
    title: "Backyard Before & After",
    category: "Before/After",
    image: "/images/portfolio-before-after-real.jpg",
    alt: "Premium landscaped backyard with curved pathway, manicured lawn, and gazebo-style focal point"
  },
  {
    title: "Stone Patio Upgrade",
    category: "Patios",
    image: "/images/portfolio-patio-real.jpg",
    alt: "Paved backyard patio with seating surrounded by shrubs and trees"
  },
  {
    title: "Fresh Sod Installation",
    category: "Lawn Installs",
    image: "/images/portfolio-lawn-real.jpg",
    alt: "Manicured lawn with decorative landscaping patterns and hedges"
  },
  {
    title: "Garden Bed Transformation",
    category: "Garden Beds",
    image: "/images/portfolio-garden-beds-real.jpg",
    alt: "Colorful flower beds with clean stone edging and green lawn"
  }
];

export type ProcessIconKey = "fileText" | "mapPinned" | "compass" | "hammer";

export interface ProcessStep {
  title: string;
  description: string;
  icon: ProcessIconKey;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Request Estimate",
    description: "Tell us about your goals and schedule your free estimate.",
    icon: "fileText"
  },
  {
    title: "Property Walkthrough",
    description: "We assess your property and discuss practical options onsite.",
    icon: "mapPinned"
  },
  {
    title: "Custom Landscape Plan",
    description: "You receive a clear plan tailored to your layout and preferences.",
    icon: "compass"
  },
  {
    title: "Professional Installation",
    description: "Our crew completes the project with craftsmanship and clean finishes.",
    icon: "hammer"
  }
];

export const testimonials = [
  {
    quote:
      "We hired GreenStone to redo our backyard and the results were incredible. The team was on time, respectful, and the finished space looks amazing.",
    name: "Megan R.",
    neighborhood: "Fort Collins homeowner"
  },
  {
    quote:
      "Our front yard had zero curb appeal before GreenStone stepped in. Their design suggestions and attention to detail made a huge difference.",
    name: "David T.",
    neighborhood: "Old Town Fort Collins"
  },
  {
    quote:
      "From estimate to install, everything felt professional and organized. We now get compliments on our lawn and garden beds every week.",
    name: "Sarah L.",
    neighborhood: "South Fort Collins"
  }
];
