// The arrow of "what is the marked part?" touches the part, stays inside the picture, and zooming keeps the part in view.
import assert from 'node:assert/strict';
import test from 'node:test';

import { allFigures } from '../src/data/figures/index.ts';
import { pinIsAtLabel, pointerFor, zoomOffset } from '../src/data/figures/pointer.ts';

test('every part of every diagram has an arrow inside the picture', () => {
  let parts = 0;
  for (const figure of allFigures) {
    for (const spot of figure.spots) {
      parts += 1;
      const { width: w, height: h } = figure;
      const { tip, tail } = pointerFor(spot, figure, Math.max(w, h) * 0.13);
      assert.ok(Math.abs(tip.x - spot.x * w) < 1e-6 && Math.abs(tip.y - spot.y * h) < 1e-6);
      assert.ok(tail.x >= 0 && tail.x <= w && tail.y >= 0 && tail.y <= h, `${figure.id} ${spot.id}: arrow leaves the picture`);
      const at = zoomOffset(spot, 2.4);
      for (const [offset, place] of [[at.left, spot.x], [at.top, spot.y]]) {
        assert.ok(offset <= 0 && offset >= 1 - 2.4 - 1e-9);
        const seen = offset + place * 2.4;
        assert.ok(seen >= -1e-9 && seen <= 1 + 1e-9);
      }
    }
  }
  assert.ok(parts > 1000);
});

test('a pin that is only beside its printed label is never shown as an arrow on the part', () => {
  const at = (id, label) => {
    const figure = allFigures.find((item) => item.id === id);
    return pinIsAtLabel(figure.spots.find((spot) => spot.label === label), figure);
  };
  assert.equal(at('gastrointestinal-system-gross:stomach-parts', 'Fundus'), true);
  assert.equal(at('neuroanatomy:cerebral-lobes', 'Frontal pole'), true);
  assert.equal(at('urinary-system-gross:kidney-internal', 'Medulla'), false);
  assert.equal(at('cardiovascular-physiology:heart', 'Aorta'), false);
});

test('an arrow on a part whose pin is at its label uses a measured point: a real part, on the picture, not hidden by a cover', async () => {
  const { TIPS_BY_TOPIC, figureTip } = await import('../src/data/figures/tips.ts');
  const { figureShape } = await import('../src/data/figures/shapes.ts');
  let count = 0;
  for (const [topic, figures] of Object.entries(TIPS_BY_TOPIC)) {
    for (const [name, rows] of Object.entries(figures)) {
      const id = `${topic}:${name}`;
      const figure = allFigures.find((item) => item.id === id);
      assert.ok(figure, id);
      assert.equal(new Set(rows.map((row) => row.split(' ')[0])).size, rows.length, `${id}: a part is listed twice`);
      for (const row of rows) {
        const spotId = row.split(' ')[0];
        const spot = figure.spots.find((item) => item.id === spotId);
        assert.ok(spot, `${id} ${spotId}`);
        const tip = figureTip(id, spotId);
        assert.ok(tip.x > 0 && tip.x < 1 && tip.y > 0 && tip.y < 1, `${id} ${row}`);
        const covers = [...(figure.masks ?? []), ...figure.spots.flatMap((item) => item.boxes ?? [])];
        assert.ok(!covers.some(([x, y, w, h]) => tip.x > x && tip.x < x + w && tip.y > y && tip.y < y + h), `${id} ${row}: hidden under a covered label`);
        assert.equal(figureShape(id, spotId), null, `${id} ${spotId}: shaded parts need no arrow`);
        const { tail } = pointerFor({ ...spot, ...tip }, figure, Math.max(figure.width, figure.height) * 0.13);
        assert.ok(tail.x >= 0 && tail.x <= figure.width && tail.y >= 0 && tail.y <= figure.height, `${id} ${spotId}: arrow leaves the picture`);
        count += 1;
      }
    }
  }
  assert.ok(count >= 850);
});

test('every shaded part belongs to a diagram, stays inside it, and covers its pin where the pin is on the part', async () => {
  const { SHAPES_BY_TOPIC, figureShape } = await import('../src/data/figures/shapes.ts');
  const traced = Object.entries(SHAPES_BY_TOPIC).flatMap(([topic, figures]) => Object.entries(figures).map(([name, parts]) => [`${topic}:${name}`, parts]));
  assert.ok(traced.length >= 130);
  for (const [id, shapes] of traced) {
    const figure = allFigures.find((item) => item.id === id);
    assert.ok(figure, id);
    for (const spotId of Object.keys(shapes)) {
      const points = figureShape(id, spotId);
      const spot = figure.spots.find((item) => item.id === spotId);
      assert.ok(spot, `${id} ${spotId}`);
      assert.ok(points.length > 3 && points.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100), `${id} ${spotId}`);
      if (pinIsAtLabel(spot, figure)) continue;
      let inside = false;
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        if ((y1 > spot.y * 100) !== (y2 > spot.y * 100) && spot.x * 100 < ((x2 - x1) * (spot.y * 100 - y1)) / (y2 - y1) + x1) inside = !inside;
      });
      assert.ok(inside, `${id} ${spotId}: the pin is outside its shape`);
    }
  }
});
