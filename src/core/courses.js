/** Stable course IDs and storage keys keep existing links and progress compatible. */
export const COURSES = {
  statistics: {
    facultyId: 'ipit',
    year: 2,
    title: 'Статистические методы анализа данных',
    short: 'Статистика',
    manifest: 'content/statistics/course.json',
    storage: 'statistica-progress-v1',
    categories: ['Основы', 'Анализ данных', 'Связи и модели'],
  },
  os: {
    facultyId: 'ipit',
    year: 2,
    title: 'Операционные системы и среды',
    short: 'Операционные системы',
    manifest: 'content/operating-systems/course.json',
    storage: 'ggntu-os-progress-v1',
    categories: ['Основы ОС', 'Ресурсы и устройства', 'Windows и Linux'],
  },
};
