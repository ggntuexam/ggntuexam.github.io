import { academicContext } from '../core/state.js';
import { FACULTIES, STUDY_YEARS, academicHref, subjectsFor } from '../core/academics.js';
import { pickerMarkup, coursePicker, initializeCoursePicker } from './course-picker.js';
import { html } from '../shared/html.js';

export function studyContext() {
  const { facultyId, year } = academicContext;
  return html`<section class="study-context" aria-label="Факультет, курс и предмет">
    ${pickerMarkup({
      id: 'faculty',
      label: 'Факультет',
      name: FACULTIES[facultyId].short,
      symbol: 'university',
      menuLabel: 'Выбери факультет',
      options: Object.entries(FACULTIES).map(([id, faculty]) => ({
        href: academicHref({ facultyId: id, year }),
        title: faculty.short,
        description: faculty.title,
        symbol: 'university',
        current: id === facultyId,
      })),
    })}
    ${pickerMarkup({
      id: 'year',
      label: 'Курс',
      name: `${year} курс`,
      symbol: 'graduation',
      menuLabel: 'Выбери курс',
      options: STUDY_YEARS.map((value) => ({
        href: academicHref({ facultyId, year: value }),
        title: `${value} курс`,
        description: subjectsFor({ facultyId, year: value }).length
          ? 'Есть материалы'
          : 'Материалы пока не добавлены',
        symbol: 'graduation',
        current: value === year,
      })),
    })}
    ${coursePicker()}
  </section>`;
}

export function initializeStudyContext(root) {
  const cleanups = [...root.querySelectorAll('.course-picker')].map(initializeCoursePicker);
  return () => cleanups.forEach((cleanup) => cleanup());
}
