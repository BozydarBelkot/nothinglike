export type Category =
  | "Sport"
  | "Stage / Concert"
  | "Nature"
  | "Architecture";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface GridPlacement {
  /** 12-column grid start (desktop). */
  start: number;
  /** Number of columns to span (desktop). */
  span: number;
  /** Aspect ratio of the cover, e.g. "4 / 5". */
  ratio: string;
  /** Vertical offset in px on desktop, for asymmetry. */
  offset?: number;
}

export interface Project {
  slug: string;
  title: string;
  category: Category;
  year: string;
  number: string;
  location: string;
  description: string;
  statement: string[];
  coverImage: string;
  featured: boolean;
  displayOrder: number;
  grid: GridPlacement;
  images: ProjectImage[];
}

// Every project has its own folder in public/images.
// hero.jpg is the cover. 01.jpg, 02.jpg, … are the gallery, in order.
export const CATEGORIES: readonly Category[] = [
  "Sport",
  "Stage / Concert",
  "Nature",
  "Architecture",
];

const FRAME_COUNT = 30;

const galleryImages: ProjectImage[] = Array.from(
  { length: FRAME_COUNT },
  (_, i) => {
    const number = String(i + 1).padStart(2, "0");
    return {
      src: `/images/raec-2026/${number}.jpg`,
      alt: `Photograph ${number} from the RAEC 2026 series`,
      caption: `Frame ${number}`,
    };
  },
);

export const projects: Project[] = [
  {
    slug: "raec-2026",
    title: "RAEC 2026",
    category: "Sport",
    year: "2026",
    number: "001",
    location: "Archive",
    description:
      "One sequence of thirty photographs from the 2026 archive, gathered in the order they were made.",
    statement: [
      "The gallery is a single body of work. The frames follow one another in the order of the shoot, without chapters or categories.",
      "More work will be added to this archive over time.",
    ],
    coverImage: "/images/raec-2026/hero.jpg",
    featured: true,
    displayOrder: 1,
    grid: { start: 1, span: 7, ratio: "4 / 5" },
    images: galleryImages,
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.displayOrder - b.displayOrder);

export const sortedProjects = [...projects].sort(
  (a, b) => a.displayOrder - b.displayOrder,
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = sortedProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };

  const previous =
    sortedProjects[(index - 1 + sortedProjects.length) % sortedProjects.length];
  const next = sortedProjects[(index + 1) % sortedProjects.length];

  return { previous, next };
}
