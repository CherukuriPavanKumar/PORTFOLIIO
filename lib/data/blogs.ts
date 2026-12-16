export interface BlogPost {
  slug: string;
  title: string;
  dateFormatted: string;
  datetime: string;
  url: string;
  image: string;
  categories: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "who-is-dhruv-jaradi-so-far",
    title: "Who is Dhruv Jaradi (so far)",
    dateFormatted: "18.01.2026",
    datetime: "2026-01-18T00:00:00.000Z",
    url: "https://medium.com/@jdhruv14/who-is-dhruv-jaradi-so-far-b2ae336abc29",
    image: "/images/blog/who-is-dhruv.webp",
    categories: ["general", "personal"],
  },
  {
    slug: "death-the-beginning-or-the-end",
    title: "Death: The Beginning or The End?",
    dateFormatted: "02.01.2025",
    datetime: "2025-01-02T00:00:00.000Z",
    url: "https://medium.com/@jdhruv14/death-the-beginning-or-the-end-dd0fa89c8f85",
    image: "/images/blog/death.webp",
    categories: ["general", "life", "philosophy", "thoughts"],
  },
  {
    slug: "perfect-days-joy-of-little-things",
    title: "Perfect Days: Joy of Little Things",
    dateFormatted: "02.01.2025",
    datetime: "2025-01-02T00:00:00.000Z",
    url: "https://medium.com/@jdhruv14/perfect-days-joy-of-little-things-b3fb1e70061e",
    image: "/images/blog/perfect-days.webp",
    categories: ["general", "thoughts", "movies"],
  },
];
