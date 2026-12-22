export type Project = {
  slug: string;
  title: string;
  role: "Solo" | "Team";
  category: string;
  description: string;
  image: string;
  imageFit?: "contain" | "cover";
};

export const projects: Project[] = [
  {
    slug: "bakery",
    title: "Talia Alon Bakery",
    role: "Solo",
    category: "Ordering site and admin, live product",
    description:
      "My own ordering site and admin. I designed the site in Figma and took it live. Real customers order from it.",
    image: "/images/work/bakery-cover.webp",
  },
  {
    slug: "audiocodes",
    title: "AudioCodes Meeting Insights",
    role: "Solo",
    category: "Enterprise SaaS redesign",
    description:
      "A redesign of the main screen of a meeting-insights product, based on interviews with two people who build it.",
    image: "/images/work/audiocodes-cover.webp",
  },
  {
    slug: "y-platform",
    title: "Y",
    role: "Solo",
    category: "Math learning platform",
    description:
      "An online math course for grades 7 to 12. I designed the flows, the catalogue and the brand.",
    image: "/images/work/y-platform-cover.png",
  },
  {
    slug: "chef-coach",
    title: "Chef Coach",
    role: "Solo",
    category: "AI product",
    description:
      "A training dashboard for cooks: skill tracking, an AI coach, and a place to decompress after service.",
    image: "/images/work/chef-coach-cover.webp",
  },
  {
    slug: "spark",
    title: "SPARK",
    role: "Solo",
    category: "Mobile app, AI",
    description:
      "A short-video learning app with AI lessons and cliffhanger endings.",
    image: "/images/work/spark-cover.webp",
    imageFit: "cover",
  },
  {
    slug: "heichal-etzion",
    title: "Heichal Etzion",
    role: "Solo",
    category: "Donation site, real client",
    description:
      "A donation page for a real synagogue campaign. Two ways to give, nothing in the way.",
    image: "/images/work/heichal-etzion-cover.webp",
    imageFit: "cover",
  },
  {
    slug: "omaka",
    title: "OMAKA",
    role: "Solo",
    category: "Brand identity",
    description: "Logo, type, colour and a full brand book for a sushi brand.",
    image: "/images/work/omaka/slide-02.webp",
    imageFit: "cover",
  },
  {
    slug: "bubble",
    title: "Bubble",
    role: "Team",
    category: "Location-based mobile app",
    description:
      "A location-based app for getting help from, and meeting, the people around you.",
    image: "/images/work/bubble-cover.png",
  },
  {
    slug: "aloora",
    title: "ALOORA",
    role: "Team",
    category: "Jewelry e-commerce, web and mobile",
    description:
      "A jewelry shop for web and mobile, designed around the doubts of buying diamonds online.",
    image: "/images/work/aloora-cover.png",
  },
  {
    slug: "tangled",
    title: "Tangled fan experience",
    role: "Team",
    category: "Campaign microsite",
    description:
      "A microsite for a charity screening of Tangled, built around hair donation.",
    image: "/images/work/tangled-cover.png",
  },
];

// Shown on the home page, in this order. The bakery leads on its own row.
// Chef Coach, SPARK, Heichal Etzion and Tangled were taken off the home page on
// 22 Dec 2026 (Talia's call, to get down to five). Their pages still work by URL.
export const WORK_ORDER = ["bakery", "audiocodes", "y-platform", "bubble", "aloora"];
