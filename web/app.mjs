import { $, el, button, link, read, params, ready, fail } from './common.mjs';
import { measure, prompts } from './model.mjs';
import { draw } from './art.mjs';
async function main() {
  const { reviewed, first, cases } = await read('labs');
  let c;
  $('review').textContent =
    'Sources checked ' + reviewed + '. Access arrangements can change.';
  function render() {
    const v = +$('value').value,
      m = measure(c.id, v);
    $('knob').textContent = c.control + ' · ' + v + ' ' + c.unit;
    $('diagram').innerHTML = draw[c.id](v);
    $('answer').textContent =
      m.n.toLocaleString('en-CA', { maximumFractionDigits: 2 }) + ' ' + m.unit;
    $('caption').textContent = {
      wind: 'The gold arrow shows drag. Double the wind speed and the force grows fourfold in this model.',
      plate:
        'A fictional portrait appears one column at a time. Gold represents stronger signal. Drag across the image or use the slider.',
      glider:
        'The circle is the assumed listening range. ' +
        (m.n <= 250
          ? 'The tag is in range. A reception is possible.'
          : 'The tag is outside the example range.'),
      muon: 'Each bright dot represents one simulated detection. The marker below shows the signed imbalance.',
    }[c.id];
  }
  function choose(r, init = false) {
    c = r;
    for (const b of $('tabs').children)
      b.setAttribute('aria-pressed', String(b.dataset.id === c.id));
    for (const key of [
      'home',
      'question',
      'signal',
      'math',
      'finding',
      'access',
    ])
      $(key).textContent = c[key];
    $('name').textContent = c.instrument;
    $('try').textContent = c.challenge;
    $('ask').textContent = prompts[c.id];
    Object.assign($('value'), {
      min: c.min,
      max: c.max,
      step: c.step,
      value: init && params.has('value') ? params.get('value') : c.start,
    });
    $('presets').replaceChildren(
      ...[c.min, c.start, c.max].map((v, i) =>
        button(i === 1 ? 'Reset' : v + ' ' + c.unit, () => {
          $('value').value = v;
          render();
        }),
      ),
    );
    $('refs').replaceChildren();
    $('visit').replaceChildren();
    for (const [label, url] of Object.entries(c.links))
      $(
        /tour|access|contact|^Ocean Tracking Network$/i.test(label)
          ? 'visit'
          : 'refs',
      ).append(link(label + ' ↗', url));
    if (c.doi)
      $('refs').append(
        link(
          'Look up this paper in Research Ledger',
          '/researchledger/?paper=' + encodeURIComponent(c.doi),
        ),
        el(
          'small',
          'If the paper is outside the saved sample, select Search Crossref to request this DOI from Crossref.',
        ),
      );
    render();
  }
  for (const r of cases) {
    const b = button(r.tab, () => choose(r));
    b.dataset.id = r.id;
    $('tabs').append(b);
  }
  $('value').oninput = render;
  function scan(e) {
    if (c.id !== 'plate') return;
    const x = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      $('diagram').getScreenCTM().inverse(),
    ).x;
    $('value').value = Math.round((x - 90) / 4);
    render();
  }
  $('diagram').onpointerdown = scan;
  $('diagram').onpointermove = (e) => {
    if (e.buttons) scan(e);
  };
  choose(
    cases.find((r) => r.id === params.get('case')) ||
      cases.find((r) => r.id === first) ||
      cases[0],
    true,
  );
  ready(() => ({ case: c.id, value: $('value').value }));
}
main().catch(fail);
