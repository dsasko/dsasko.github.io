/**
 * Links the work-rail timeline and the work list:
 * - clicking a stop on the timeline scrolls to that job, without adding a #hash to the URL;
 * - the job currently at the top of the viewport is highlighted in the list and on the timeline.
 */

const jobs = [...document.querySelectorAll<HTMLElement>('.job[data-role]')];
const jobList = document.querySelector<HTMLElement>('.jobs');

let activeId: string | null = null;
let frame = 0;

document.addEventListener('click', (event) => {
  const link =
    event.target instanceof Element ? event.target.closest<HTMLElement>('[data-jump]') : null;
  const job = link && document.getElementById(`role-${link.dataset.jump}`);
  if (!job) return;
  event.preventDefault();
  job.scrollIntoView({ block: 'start' });
});

function setActive(id: string | null) {
  if (id === activeId) return;
  activeId = id;
  document
    .querySelectorAll('[data-role].is-active')
    .forEach((el) => el.classList.remove('is-active'));
  if (id) {
    document.querySelectorAll(`[data-role="${id}"]`).forEach((el) => el.classList.add('is-active'));
  }
}

function update() {
  frame = 0;
  if (!jobs.length || !jobList) return;

  // A role is current once its top crosses this line, until the next one does.
  const line = Math.min(window.innerHeight * 0.3, 240);
  let current: HTMLElement | null = null;
  for (const job of jobs) {
    if (job.getBoundingClientRect().top > line) break;
    current = job;
  }
  if (jobList.getBoundingClientRect().bottom < line) current = null;

  setActive(current?.dataset.role ?? null);
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule, { passive: true });
update();
