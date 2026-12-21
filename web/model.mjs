export function measure(id, v) {
  switch (id) {
    case 'wind':
      return { n: 0.5 * 1.2 * 10 * 0.6 * (v / 3.6) ** 2, unit: 'N of drag' };
    case 'plate':
      return { n: v * 80, unit: 'of 6,400 pixels' };
    case 'glider':
      return { n: Math.hypot(v, 120), unit: 'm to the tag' };
    case 'muon':
      return { n: (2 * v - 100) / 100, unit: 'asymmetry' };
    default:
      throw Error('Unknown instrument');
  }
}
export const prompts = {
  wind: 'How do you subtract the force on the supports from the force on the truck?',
  plate: 'How do you tell a weak trace of mercury from the background signal?',
  glider:
    'What does a burst of missing detections look like when the receiver is still working?',
  muon: 'What changes in the plot when one detector counts more efficiently than another?',
};

export function validReading(c, value) {
  return Number.isFinite(value) && value >= c.min && value <= c.max &&
    Number.isInteger((value - c.min) / c.step);
}

export function change(id, from, to) {
  const unit = {wind: 'N', plate: 'pixels', glider: 'm', muon: 'in asymmetry'}[id];
  return { n: measure(id, to).n - measure(id, from).n, unit };
}
