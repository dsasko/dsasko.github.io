/**
 * The route chart is rendered at build time, so "today" is the build date. This moves the
 * "you are here" marker, the flat end of the route and every ongoing role to the visitor's
 * actual today. Path templates carry a NOWX placeholder for that x position.
 */

const DAY_MS = 864e5;
const now = new Date();
const today = now.getFullYear() + (+now - +new Date(now.getFullYear(), 0, 1)) / (365.25 * DAY_MS);

const round1 = (n: number) => Math.round(n * 10) / 10;

function placeToday(chart: HTMLElement) {
  chart.dataset.placed = '';
  const start = Number(chart.dataset.start);
  const end = Number(chart.dataset.end);

  chart.querySelectorAll<SVGSVGElement>('svg').forEach((svg) => {
    const padL = Number(svg.dataset.padL);
    const plotW = Number(svg.dataset.plotW);
    const x = round1(padL + Math.min(1, (today - start) / (end - start)) * plotW);

    svg.querySelectorAll<SVGPathElement>('[data-tpl-d]').forEach((path) => {
      path.setAttribute('d', (path.dataset.tplD ?? '').split('NOWX').join(String(x)));
    });

    svg.querySelectorAll<SVGLineElement>('[data-now-x2]').forEach((line) => {
      line.setAttribute('x2', String(x));
      // Highlight lines animate over their real length, so keep it in step with "today".
      if (line.style.getPropertyValue('--len')) {
        const length = Math.max(round1(x - Number(line.getAttribute('x1'))), 0);
        line.style.setProperty('--len', String(length));
      }
    });

    svg.querySelectorAll<SVGRectElement>('[data-x0]').forEach((rect) => {
      rect.setAttribute('width', String(Math.max(x - Number(rect.dataset.x0), 2)));
    });

    svg.querySelectorAll<SVGGElement>('[data-now-move]').forEach((marker) => {
      marker.style.transform = `translateX(${x}px)`;
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-js="route"]:not([data-placed])').forEach(placeToday);
