/**
 * The curriculum in reading order. Ticket 29 fills it as lessons land; until
 * then the resume slot's lesson branch finds nothing and falls through.
 */
export type Lesson = {
  slug: string;
  title: string;
};

export const LESSONS: readonly Lesson[] = [];
