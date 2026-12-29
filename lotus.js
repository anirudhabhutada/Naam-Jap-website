// Web demo adapted from the Android app's lotus renderer.
const seq = (length, callback) => Array.from({length}, (_, i) => callback(i)).join('');
// Petals are drawn from the tip to the hinge along two cubic curves.
// A pair shares a hinge angle and opens at the same stage of the round.
// [first petal, pair, closed angle, tip, outer controls, inner controls, hinge]
const lotusLayers = [
  [14, false, 0, [313, 14], [285, 64, 87, 111], [341, 64, 539, 111], [313, 376]],
  [12, true, 1, [205, 16], [132, 65, 63, 189], [176, 67, 294, 43], [253, 316]],
  [10, true, 10, [53, 106], [89, 132, -18, 264], [164, 135, 163, 259], [246, 350]],
  // The lower wings share a colour phase with the thin fold beneath them.
  [8, true, -10, [41, 258], [74, 263, 52, 411], [135, 245, 141, 316], [268, 388]],
  [8, true, 12, [13, 222], [65, 226, 32, 361], [132, 217, 137, 322], [262, 375]],
  [6, true, -3, [94, 387], [157, 355, 175, 449], [150, 311, 241, 377], [314, 417]],
  [4, true, -6, [148, 183], [70, 297, 185, 361], [167, 231, 234, 229], [289, 396]],
  [2, true, -10, [175, 274], [140, 344, 207, 394], [205, 308, 273, 285], [313, 416]],
  [1, false, 0, [313, 280], [275, 320, 188, 354], [351, 320, 438, 354], [313, 434]],
];

let lotusArt;
function lotusPetal([first, pair, angle, tip, left, right, base]) {
  const line = fraction => {
    const c = left.map((v, i) => (v + (right[i] - v) * fraction).toFixed(1));
    return 'M' + tip + 'C' + c + ' ' + base;
  };
  const shape = line(0) + 'C' + right.slice(2) + ' ' + right.slice(0, 2) + ' ' + tip + 'Z';
  const id = 'lp' + first + '-' + tip[0];
  const axis = 'gradientUnits="userSpaceOnUse" x1="' + tip[0] + '" y1="' + tip[1] +
    '" x2="' + base[0] + '" y2="' + base[1] + '"';
  const tones = (key, palette) => '<linearGradient id="' + id + key + '" ' + axis + '>' +
    palette.map(([n, color]) => '<stop offset="' + n + '" stop-color="' + color + '"/>').join('') +
    '</linearGradient>';
  const defs = '<defs>' +
    tones('ivory', [[0,'#ffebce'],[.22,'#fff8ef'],[.58,'#fcf4e8'],[.85,'#f7ddbd'],[1,'#fff3de']]) +
    tones('rose', [[0,'#ff794e'],[.09,'#f83d66'],[.3,'#ff8491'],[.55,'#ffae8f'],[.76,'#ffb345'],[.89,'#ff8a0b'],[1,'#fff3aa']]) +
    tones('vein', [[0,'#ee5645'],[.4,'#ffddd0'],[.7,'#fff7c5'],[1,'#fffdcb']]) +
    '<path id="' + id + '" d="' + shape + '"/></defs>';
  const body = (key, edge) => '<use href="#' + id + '" fill="url(#' + id + key +
    ')" stroke="' + edge + '" stroke-width="1.4" stroke-linejoin="round"/>';
  // Fine fibres follow the curvature of the petal, even as it fans out.
  const fibres = seq(19, k => {
    const f = (k+1) / 20;
    return '<path d="' + line(f) + '" stroke="' + (k%3===0 ? '#bf5a29' : 'url(#' + id + 'vein)') +
      '" opacity="' + (k%3===0 ? .1 : .35) + '" stroke-width="' + (k%4===0 ? 1.75 : .8) + '"/>';
  });
  const veins = '<path d="' + line(.09) + ' ' + line(.94) +
    '" stroke="#fffecc" stroke-width="1.6" opacity=".78"/>' +
    '<path d="' + line(.5) + '" stroke="#fff6dd" stroke-width="4" opacity=".28"/>';
  const petal = '<g class="bloomLeaf" data-start="' + first + '" style="transform-origin:' +
    base[0] + 'px ' + base[1] + 'px;--fold:' + angle + 'deg">' +
    '<use href="#' + id + '" stroke="#fffef8" stroke-width="5"/>' +
    body('ivory', '#edad57') + '<g class="roseWash">' + body('rose','#ff9a11') + '</g>' +
    '<g class="ribs"><use href="#' + id + '" fill="url(#silkSheen)"/>' + fibres + veins + '</g>' +
    '<use href="#' + id + '" fill="none" stroke="#ffb028" stroke-width=".85"/>' +
    '</g>';
  return defs + petal + (pair ? '<g transform="translate(626 0) scale(-1 1)">' + petal + '</g>' : '');
}

function lotusCounter() {
  if (!lotusArt) {
    const halo = '<radialGradient id="lotusHalo"><stop offset="0" stop-color="var(--heart)"/>' +
      '<stop offset=".5" stop-color="var(--heart)" stop-opacity=".98"/>' +
      '<stop offset=".8" stop-color="var(--heart)" stop-opacity=".78"/>' +
      '<stop offset="1" stop-color="var(--heart)" stop-opacity="0"/></radialGradient>';
    const sheen = '<radialGradient id="silkSheen" cx=".5" cy=".63" r=".55">' +
      '<stop stop-color="#fffde2" stop-opacity=".42"/><stop offset=".64" stop-color="#fff8cc" stop-opacity="0"/>' +
      '<stop offset=".86" stop-color="#ae471a" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></radialGradient>';
    const sparkles = seq(54, i => {
      const a = i * 2.39996, radius = 1 + .18 * Math.cos(7*i);
      return '<circle cx="' + (313+213*radius*Math.cos(a)).toFixed(1) +
        '" cy="' + (213+164*radius*Math.sin(a)).toFixed(1) + '" r="' +
        (1+i%4*.43) + '" fill="' + (i%3 ? '#fffed9' : '#ffb425') + '"/>';
    });
    lotusArt = '<svg class="lotusArt" aria-hidden="true" viewBox="0 0 626 446" fill="none">' +
      '<defs>' + halo + sheen + '<radialGradient id="lotusLight"><stop stop-color="#fffacd"/>' +
      '<stop offset="1" stop-color="#ffbd23" stop-opacity="0"/></radialGradient></defs>' +
      lotusLayers.slice(0,5).map(lotusPetal).join('') +
      '<ellipse cx="313" cy="200" rx="180" ry="165" fill="url(#lotusHalo)"/>' +
      lotusLayers.slice(5).map(lotusPetal).join('') +
      '<ellipse cx="313" cy="411" rx="70" ry="22" fill="url(#lotusLight)"/>' +
      '<g class="pollen">' + sparkles + '</g></svg>';
  }
  return lotusArt;
}

function paintLotus(value) {
  const art = document.querySelector('.lotusArt');
  // The final count remains visible until the first tap of the next round.
  const n = value ? (value - 1) % 108 + 1 : 0;
  const progress = n / 108;
  art.classList.toggle('inBloom', progress === 1);
  for (const leaf of art.querySelectorAll('.bloomLeaf')) {
    const start = Number(leaf.dataset.start);
    if (start <= 2) leaf.style.setProperty('--fan', progress.toFixed(3));
    const span = start === 1 || start === 14 ? 1 : 2;
    const stage = Math.max(0, Math.min(1, (progress*14 - start + 1)/span));
    const amount = (start === 1 && n ? Math.max(.32, stage) : stage).toFixed(3);
    if (leaf.dataset.open === amount) continue;
    leaf.dataset.open = amount;
    leaf.style.setProperty('--open', amount);
  }
}

const count = document.querySelector('#count');
const artContainer = document.querySelector('.bloom');
artContainer.innerHTML = lotusCounter();
function updateCount(value) {
  const complete = Math.floor(value / 108);
  count.textContent = value;
  count.style.fontSize = Math.min(19.9, 64 / String(value).length) + 'cqw';
  document.querySelector('#status').textContent = value + ' chants, ' + complete + (complete === 1 ? ' mala complete' : ' malas complete');
  document.querySelector('.current').textContent = value;
  document.querySelector('.rounds').textContent = complete;
  document.querySelector('.total').textContent = value.toLocaleString('en-IN');
  paintLotus(value);
}
updateCount(64);
document.querySelector('.tap').addEventListener('click', () => updateCount(Number(count.textContent) + 1));
document.querySelector('.reset').addEventListener('click', () => updateCount(0));
