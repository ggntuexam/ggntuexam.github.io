import { COURSES } from './courses.js';
import { DEFAULT_CONTEXT } from './academics.js';

export let courseId = 'statistics';
export let academicContext = { ...DEFAULT_CONTEXT };
export let currentPath = '';
export let data;
export let lectures = [];
export let bank = [];
export let store;

export const course = () => COURSES[courseId];
export const findLecture = (id) => lectures.find((lecture) => lecture.id === id);
export const best = (id) =>
  Math.max(
    0,
    ...store.attempts
      .filter((attempt) => attempt.topic === id)
      .map((attempt) => Math.round((attempt.score / attempt.total) * 100)),
  );
export const sourceImage = (page) =>
  data.sources.find((source) => source.page === page)?.file || '';

export function activateCourse(id, content, progress, path) {
  courseId = id;
  academicContext = { facultyId: COURSES[id].facultyId, year: COURSES[id].year };
  currentPath = path;
  data = content;
  lectures = content.lectures;
  store = progress;
  bank = lectures.flatMap((lecture) =>
    lecture.questions.map((question, index) => ({
      ...question,
      id: `${lecture.id}:${index}`,
      lecture: lecture.id,
    })),
  );
}

export function activateProgram(context) {
  courseId = null;
  academicContext = context;
  currentPath = 'program';
  data = null;
  lectures = [];
  bank = [];
  store = { read: [], saved: [], attempts: [], known: [] };
}
