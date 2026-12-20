/** Public site URL. Set NEXT_PUBLIC_SITE_URL once the production domain is live;
 *  client code falls back to the current origin when it is empty. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export const USER = {
  displayName: "Pavan Kumar Cherukuri",
  username: "CherukuriPavanKumar",
  taglines: ["20 • Engineer", "Always Learning", "Trying to do better", "As restless as ever"],
  email: "pavankumarcherukuri01@gmail.com",
  github: "https://github.com/CherukuriPavanKumar",
  twitter: "https://x.com/PavanKu13960668",
  linkedin: "https://www.linkedin.com/in/cherukuripavankumar369/",
  resume: "/resume/general-resume.pdf",
  initialVisitorCount: 27044,
};

export const QUOTE = {
  text: "Any intelligent fool can make things bigger and more complex... It takes a touch of genius — and a lot of courage to move in the opposite direction.",
  author: "E. F. Schumacher",
};
