import { $ } from '../shared/dom.js';
import { html } from '../shared/html.js';
import { parseRoute } from './navigation.js';
import { loadCourse } from './content.js';
import { readStore } from './progress.js';
import { activateCourse, activateProgram, course, findLecture } from './state.js';
import { header } from '../components/header.js';
import { footer } from '../components/footer.js';
import { home } from '../pages/home.js';
import { catalog } from '../pages/catalog.js';
import { lectureView } from '../pages/lecture.js';
import { quizHub, startQuiz, stopQuiz } from '../pages/quizzes.js';
import { flashcards } from '../pages/flashcards.js';
import { sources } from '../pages/sources.js';
import { progress } from '../pages/progress.js';
import { notFound } from '../pages/not-found.js';
import { osPractice } from '../features/operating-systems/assessment.js';
import { schedulingView } from '../features/operating-systems/scheduling-view.js';

import { resolveAcademicContext, FACULTIES } from './academics.js';
import { program } from '../pages/program.js';

let routeVersion = 0;

export async function route() {
  const version = ++routeVersion;
  const target = parseRoute(location.hash);
  const { page, id } = target;
  stopQuiz();
  $('#main').setAttribute('aria-busy', 'true');
  try {
    if (page === 'program') {
      const context = resolveAcademicContext(target.query);
      activateProgram(context);
      header(true);
      footer();
      $('#footer').hidden = false;
      document.body.classList.remove('quiz-active');
      program();
      document.title = `${FACULTIES[context.facultyId].short} · ${context.year} курс — ГГНТУ · Экзамены`;
      document.querySelector('meta[name="description"]').content =
        'Выбери факультет, курс и предмет для подготовки к экзаменам ГГНТУ.';
    } else {
      const content = await loadCourse(target.courseId);
      if (version !== routeVersion) return;
      activateCourse(target.courseId, content, readStore(target.courseId), target.path);
      header(!page);
      footer();
      $('#footer').hidden = page === 'exam' || (page === 'quiz' && !!id);
      document.body.classList.toggle('quiz-active', $('#footer').hidden);
      if (!page) home();
      else if (page === 'lectures') catalog(target.query.get('q') || '');
      else if (page === 'lecture') lectureView(id);
      else if (page === 'quiz' && !id) quizHub();
      else if (page === 'quiz') startQuiz(id);
      else if (page === 'exam') startQuiz('all', true);
      else if (page === 'flashcards') flashcards(id || 'all');
      else if (page === 'sources') sources();
      else if (page === 'progress') progress();
      else if (page === 'practice' && target.courseId === 'os') osPractice();
      else if (page === 'scheduling' && target.courseId === 'os') schedulingView();
      else notFound();
      document.title =
        page === 'lecture' && findLecture(id)
          ? `${findLecture(id).title} — ГГНТУ · Экзамены`
          : `${course().title} — ГГНТУ · Экзамены`;
      document.querySelector('meta[name="description"]').content = content.description;
    }
    window.scrollTo(0, 0);
    if ($('#source-dialog').open) $('#source-dialog').close();
    $('#main').focus({ preventScroll: true });
  } catch (error) {
    if (version !== routeVersion) return;
    console.error('Course rendering failed', error);
    $('#main').innerHTML = html`<div class="container empty-state page">
      <h1>Не удалось загрузить материалы</h1>
      <p>Проверь подключение и попробуй ещё раз.</p>
      <button class="button primary" id="reload-course">Повторить загрузку</button>
    </div>`;
    $('#reload-course').onclick = route;
  } finally {
    if (version === routeVersion) $('#main').removeAttribute('aria-busy');
  }
}
