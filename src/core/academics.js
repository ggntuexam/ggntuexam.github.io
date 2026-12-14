import { COURSES } from './courses.js';

// Names: https://www.gstou.ru/structure/institute.php
export const FACULTIES = {
  ipit: { short: 'ИПИТ', title: 'Институт прикладных информационных технологий' },
  oil: { short: 'Нефть и газ', title: 'Институт нефти и газа' },
  economy: {
    short: 'Цифровая экономика',
    title: 'Институт цифровой экономики и технологического предпринимательства',
  },
  architecture: {
    short: 'Строительство и дизайн',
    title: 'Институт строительства, архитектуры и дизайна',
  },
  energy: { short: 'Энергетика', title: 'Институт энергетики' },
  spo: { short: 'ФСПО', title: 'Факультет среднего профессионального образования' },
};
export const STUDY_YEARS = [1, 2, 3, 4, 5, 6];
export const DEFAULT_CONTEXT = { facultyId: 'ipit', year: 2 };

export function resolveAcademicContext(query) {
  const facultyId = query.get('faculty');
  const year = Number(query.get('year'));
  return {
    facultyId: Object.hasOwn(FACULTIES, facultyId) ? facultyId : DEFAULT_CONTEXT.facultyId,
    year: STUDY_YEARS.includes(year) ? year : DEFAULT_CONTEXT.year,
  };
}

export function academicHref(context) {
  return `#program?faculty=${encodeURIComponent(context.facultyId)}&year=${context.year}`;
}

export function subjectsFor(context) {
  return Object.entries(COURSES).filter(
    ([, subject]) => subject.facultyId === context.facultyId && subject.year === context.year,
  );
}

export function subjectHref(id) {
  return '#' + COURSES[id].routePrefix;
}
