export interface BookItem {
  title: string;
  author: string;
  image: string;
}

export interface BookSection {
  status: "reading" | "read" | "to-read";
  label: string;
  books: BookItem[];
}

export const BOOK_SECTIONS: BookSection[] = [
  {
    status: "reading",
    label: "Reading",
    books: [
      {
        title: "The Gita for Gen Z",
        author: "Rania Sen",
        image: "/images/books/gita-gen-z.jpg",
      },
    ],
  },
  {
    status: "read",
    label: "Read",
    books: [
      {
        title: "My Gita",
        author: "Devdutt Pattanaik",
        image: "/images/books/my-gita.jpg",
      },
      {
        title: "Days at the Morisaki Bookshop",
        author: "Satoshi Yagisawa",
        image: "/images/books/morisaki-1.jpg",
      },
    ],
  },
  {
    status: "to-read",
    label: "To Read",
    books: [
      {
        title: "More Days at the Morisaki Bookshop",
        author: "Yoko Ogawa",
        image: "/images/books/morisaki-2.jpg",
      },
      {
        title: "The Almanack of Naval Ravikant",
        author: "Eric Jorgenson",
        image: "/images/books/naval.jpg",
      },
    ],
  },
];

export interface FavouriteItem {
  title: string;
  image: string;
}

export interface FavouriteSection {
  kind: "movies" | "series" | "anime";
  label: string;
  items: FavouriteItem[];
}

export const FAVOURITE_SECTIONS: FavouriteSection[] = [
  {
    kind: "movies",
    label: "Movies",
    items: [
      { title: "F1", image: "/images/movies/f1.jpg" },
      { title: "The Social Network", image: "/images/movies/social-network.jpg" },
      { title: "Harakiri", image: "/images/movies/harakiri.jpg" },
      {
        title: "The Good, the Bad and the Ugly",
        image: "/images/movies/good-bad-ugly.jpg",
      },
      {
        title: "The Shawshank Redemption",
        image: "/images/movies/shawshank.jpg",
      },
    ],
  },
  {
    kind: "series",
    label: "Series",
    items: [
      { title: "The Office", image: "/images/movies/the-office.jpg" },
      { title: "Silicon Valley", image: "/images/movies/silicon-valley.jpg" },
      { title: "Dark", image: "/images/movies/dark.jpg" },
    ],
  },
  {
    kind: "anime",
    label: "Anime",
    items: [
      { title: "Haikyuu!!", image: "/images/movies/haikyuu.jpg" },
      { title: "Naruto", image: "/images/movies/naruto.jpg" },
      { title: "Vinland Saga", image: "/images/movies/vinland-saga.jpg" },
      { title: "Link Click", image: "/images/movies/link-click.jpg" },
      { title: "Attack on Titan", image: "/images/movies/aot.jpg" },
    ],
  },
];
