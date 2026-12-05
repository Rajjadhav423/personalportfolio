// Papershelf: papers you have read or plan to read, with your own one-line takeaway.
//
// - status: "read" | "reading" | "to-read"
// - note: your takeaway in one or two sentences (shown under the title)
// - draft: true hides the entry on the live site (it still shows in `npm run dev`)
//
export type ShelfStatus = "read" | "reading" | "to-read";

export type ShelfPaper = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  url: string;
  status: ShelfStatus;
  tags: string[];
  note?: string;
  draft?: boolean;
};

// Add a paper here once you have read it (or are reading it), with your own one-line note. Example:
// {
//   title: "Paper title",
//   authors: "Author One, Author Two",
//   venue: "Conference or journal",
//   year: 2024,
//   url: "https://link-to-the-paper",
//   status: "read",
//   tags: ["Distributed systems"],
//   note: "What you took away from it, in a sentence or two.",
// },
export const papershelf: ShelfPaper[] = [];
