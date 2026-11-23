// Route list used by scripts/prerender.mjs at build time.
export { eventProjects, marketingProjects } from './data/projects';
import { coursesByInstitution, allCourses } from './data/education';

export const educationData = Object.fromEntries(
  [...Object.keys(coursesByInstitution), ...allCourses.map((c) => c.slug)].map((s) => [s, true]),
);
