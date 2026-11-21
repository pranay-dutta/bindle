export interface NytBookList {
  id: number;
  books?: NytBook[];
  list_name: string;
  list_name_encoded: string;
}
export const AgeGroup = {
  Ages12AndUp: "Ages 12 and up",
  Ages12To18: "Ages 12 to 18",
  Ages14AndUp: "Ages 14 and up",
  Ages3To6: "Ages 3 to 6",
  Ages4To8: "Ages 4 to 8",
  Ages6To9: "Ages 6 to 9",
  Ages9To12: "Ages 9 to 12",
  Empty: "",
} as const;

export const Name = {
  Amazon: "Amazon",
  AppleBooks: "Apple Books",
  BarnesAndNoble: "Barnes and Noble",
  BarnesNoble: "Barnes & Noble",
  BooksAMillion: "Books-A-Million",
  BookshopOrg: "Bookshop.org",
} as const;

export type Name = (typeof Name)[keyof typeof Name];
export type AgeGroup = (typeof AgeGroup)[keyof typeof AgeGroup];

export interface BuyLink {
  name: Name;
  url: string;
}

export interface Isbn {
  isbn10: string;
  isbn13: string;
}
export interface NytBook {
  age_group: AgeGroup;
  amazon_product_url: string;
  article_chapter_link: string;
  asterisk: number;
  author: string;
  book_image: string;
  book_image_height: number;
  book_image_width: number;
  book_review_link: string;
  book_uri: string;
  contributor: string;
  contributor_note: string;
  created_date: Date;
  dagger: number;
  description: string;
  first_chapter_link: string;
  price: string;
  primary_isbn10: string;
  primary_isbn13: string;
  publisher: string;
  rank: number;
  rank_last_week: number;
  sunday_review_link: string;
  title: string;
  updated_date: Date;
  weeks_on_list: number;
  isbns: Isbn[];
  buy_links: BuyLink[];
}
export interface List {
  display_name: string;
  list_name: string;
  list_name_encoded: string;
  normal_list_ends_at: number;
  updated: "WEEKLY" | "MONTHLY";
  list_id: number;
  uri: string;
  books: NytBook[];
}

/**
 * Only use `Overview` or `List` as the type argument for `T`.
 *
 * Example:
 *   `FetchResponse<Overview>`
 *   `FetchResponse<List>`
 */
export interface FetchResponse<T> {
  status: string;
  copyright: string;
  num_results: number;
  last_modified?: string;
  results: T;
}

export type Categories =
  | "combined-print-and-e-book-fiction"
  | "combined-print-and-e-book-nonfiction"
  | "hardcover-fiction"
  | "hardcover-nonfiction"
  | "trade-fiction-paperback"
  | "paperback-nonfiction"
  | "advice-how-to-and-miscellaneous"
  | "childrens-middle-grade-hardcover"
  | "picture-books"
  | "series-books"
  | "young-adult-hardcover"
  | "audio-fiction"
  | "audio-nonfiction"
  | "business-books"
  | "graphic-books-and-manga"
  | "mass-market-monthly"
  | "middle-grade-paperback-monthly"
  | "young-adult-paperback-monthly";

export type Book = {
  id: string;
  image: string;
  title: string;
  author: string;
  description: string | null;
  price: number;
  discount: number;
  isbn10: string | null;
  isbn13: string | null;
};

export type CartItem = {
  id: string;
  quantity: number;
  cartId: string;
  bookId: string;
};

export type OrderItem = {
  id: string;
  price: number;
  quantity: number;
  orderId: string;
  bookId: string;
};

export interface Order {
  id: string;
  createdAt: Date;
  totalPrice: number;
  userId: string;
}
