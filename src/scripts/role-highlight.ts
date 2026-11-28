/**
 * Links the route chart and the work list:
 * - clicking (or pressing Enter/Space on) a role in the chart scrolls to that job, without a #hash;
 * - the job currently at the top of the viewport is highlighted in the list and on both charts.
 */

const jobs = [...document.querySelectorAll<HTMLElement>('.job[data-role]')];
const jobList = document.querySelector<HTMLElement>('.jobs');

let activeId: string | null = null;
let frame = 0;

function jumpTo(id: string | undefined) {
  if (!id) return;
  document.getElementById(`role-${id}`)?.scrollIntoView({ block: 'start' });
}

function jumpTarget(event: Event, selector: string) {
  return event.target instanceof Element
    ? event.target.closest<HTMLElement | SVGElement>(selector)
    : null;
}

document.addEventListener('click', (event) => {
  jumpTo(jumpTarget(event, '[data-jump]')?.dataset.jump);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const target = jumpTarget(event, '[data-jump][tabindex="0"]');
  if (!target) return;
  event.preventDefault();
  jumpTo(target.dataset.jump);
});

function setActive(id: string | null) {
  if (id === activeId) return;
  activeId = id;
  document
    .querySelectorAll('[data-role].is-active')
    .forEach((el) => el.classList.remove('is-active'));
  if (id) {
    document
      .querySelectorAll(`[data-role="${id}"], [data-also~="${id}"]`)
      .forEach((el) => el.classList.add('is-active'));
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
