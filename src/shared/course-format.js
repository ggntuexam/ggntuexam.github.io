import { plural } from './format.js';

const sectionLabel = (lecture) => {
  const count = lecture.sections.length;
  return `${count} ${plural(count, ['раздел', 'раздела', 'разделов'])}`;
};

export { sectionLabel };
