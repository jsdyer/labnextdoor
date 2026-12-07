// All SVG geometry uses local numeric inputs. The article text is rendered separately.
const a = '#78ead9',
  g = '#ffca65',
  b = '#8882ed',
  pink = '#ff8781',
  dark = '#12152d';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const text = (x, y, t, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const ring = (x, y, r, c, s = 'none', w = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const path = (d, s, w = 2, f = 'none') =>
  `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const rect = (x, y, w, h, c, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
function truck(v) {
  return (
    text(20, 25, 'Air → ' + v + ' km/h', 'start') +
    rect(10, 42, 480, 7, '#7473a3') +
    rect(10, 242, 480, 12, '#7473a3') +
    (v
      ? many(6, (i) =>
          path(
            'M15 ' +
              (104 + 18 * i) +
              ' C70 ' +
              (104 + 18 * i) +
              ' 65 ' +
              (57 + i * 8) +
              ' 185 ' +
              (57 + i * 8) +
              ' S390 ' +
              (55 + i * 8) +
              ' 484 ' +
              (68 + i * 15),
            a,
            1 + v / 140,
          ),
        )
      : '') +
    rect(197, 107, 210, 101, '#a5a0ff', 4) +
    many(15, (i) => rect(202 + i * 13, 112, 2, 90, '#8984df')) +
    path('M95 216V173L110 157 130 124 187 110V216Z', g, 2, g) +
    path('M116 158L136 132H163V158Z', dark, 1, dark) +
    rect(90, 202, 322, 17, '#5e7196', 3) +
    rect(94, 183, 14, 7, white) +
    [130, 186, 220, 358, 391]
      .map(
        (x) =>
          ring(x, 225, 17, dark, '#cecfec', 2) + ring(x, 225, 7, '#848abe'),
      )
      .join('') +
    rect(201, 255, 99, 17, a, 4) +
    text(250, 298, 'Force balance') +
    (v
      ? path('M211 158h' + 190 * (v / 120) ** 2, g, 6) +
        path('M' + (211 + 190 * (v / 120) ** 2) + ' 158l-6 -5v10Z', g, 1, g)
      : '')
  );
}
const white = '#fff7e1';
function plate(v) {
  // A fictional portrait built from a pixel grid, with identical noise at every setting.
  const z = 90 + 4 * v;
  const person = (x, y) =>
    ((x - 39) / 15) ** 2 + ((y - 28) / 19) ** 2 < 1 ||
    ((x - 39) / 31) ** 2 + ((y - 75) / 26) ** 2 < 1 ||
    (x > 33 && x < 45 && y > 38 && y < 59);
  let light = '',
    mid = '',
    rust = '';
  for (let i = 0; i < 80; i++)
    for (let j = 0; j < 80; j++) {
      const t = (i * 97 + j * 53 + i * j * 11) % 59,
        p = 'M' + (90 + 4 * i) + ' ' + (9 + 3.45 * j) + 'h4v3.55h-4Z';
      const shadow =
        (i - 32) ** 2 + (j - 28) ** 2 < 6 ||
        (i - 45) ** 2 + (j - 28) ** 2 < 6 ||
        (Math.abs(i - 39) < 5 && j === 38) ||
        (j < 19 && j < 16 + 4 * Math.sin(i / 4)) ||
        (j > 54 && Math.abs(i - 39) < (j - 54) / 2);
      if (i < v) {
        if (person(i, j) && !shadow) {
          if (t < 16) mid += p;
          else light += p;
        } else if (t < 4) mid += p;
      } else if (Math.sin(i / 8 + j / 9) + Math.cos(j / 4 - i / 7) + t / 55 > 1)
        rust += p;
    }
  return (
    rect(82, 2, 336, 291, '#c5a987', 6) +
    rect(90, 9, 320, 276, '#594f5e') +
    rect(90, 9, 4 * v, 276, dark) +
    path(rust, 'none', 0, '#896858') +
    path(mid, 'none', 0, '#a17a58') +
    path(light, 'none', 0, g) +
    path('M' + z + ' 2v291', a, 3) +
    text(250, 308, 'Scan →')
  );
}
function glider(v) {
  const x = 250 + 0.5 * v,
    hit = Math.hypot(v, 120) <= 250;
  return (
    rect(0, 51, 500, 230, '#09486b') +
    many(8, (i) =>
      path(
        'M0 ' + (74 + i * 26) + 'q30 -7 60 0' + 't60 0'.repeat(8),
        '#246381',
        1,
      ),
    ) +
    ring(x, 80, 125, '#74ecde18', a, 2) +
    path('M0 51H500', a, 2) +
    path('M' + x + ' 80L250 140', hit ? g : '#b4bad5', 3) +
    `<g transform="translate(${x} 0)">` +
    rect(-39, 41, 78, 12, g, 6) +
    rect(-16, 30, 32, 11, white, 2) +
    path('M10 30V9M0 53V180', white, 2) +
    ring(0, 80, 7, g) +
    many(5, (i) => path('M-22 ' + (151 + 8 * i) + 'l44 -10', white, 4)) +
    '</g>' +
    many(3, (i) =>
      path(
        'M' +
          (237 - i * 9) +
          ' ' +
          (124 - i * 9) +
          'q' +
          (13 + i * 9) +
          ' -11 ' +
          (26 + 18 * i) +
          ' 0',
        g,
        2,
      ),
    ) +
    '<g transform="translate(250 154)">' +
    many(4, (i) =>
      path(
        'M-12 0l-22 ' + (i * 9 - 9) + ' -9 14M12 0l22 ' + (i * 9 - 9) + ' 9 14',
        pink,
        3,
      ),
    ) +
    ring(0, 0, 16, pink) +
    rect(-7, -19, 14, 7, g, 2) +
    '</g>' +
    path('M0 228Q105 190 229 216T500 216V281H0Z', 'none', 0, '#3e384c') +
    text(250, 262, 'Tagged crab · 120 m below receiver') +
    text(
      250,
      305,
      hit ? 'Inside the example range' : 'Beyond the example range',
    )
  );
}
function counters(v) {
  const dots = (n, x, c) =>
    many(100, (i) =>
      ring(
        x + (i % 10) * 11,
        97 + Math.floor(i / 10) * 11,
        3.8,
        i < n ? c : '#414569',
      ),
    );
  return (
    text(250, 30, 'One time bin · 100 detections') +
    rect(208, 107, 84, 79, b, 9) +
    path('M250 103V58M242 90l8 13 8-13', a, 4) +
    text(250, 153, 'Sample') +
    path('M204 147H164m10-8-10 8 10 8M296 147h40m-10-8 10 8-10 8', white, 2) +
    dots(100 - v, 31, a) +
    dots(v, 370, g) +
    text(81, 78, 'Backward') +
    text(420, 78, 'Forward') +
    text(81, 227, 100 - v) +
    text(420, 227, v) +
    path('M60 266H440', white, 2) +
    ring(60 + 3.8 * v, 266, 9, g) +
    text(60, 300, '−1') +
    text(250, 300, '0') +
    text(440, 300, '+1')
  );
}
export const draw = { wind: truck, plate, glider, muon: counters };
