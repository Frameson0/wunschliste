// Wichtel-Lose ziehen: Jede Person beschenkt genau eine andere, niemand sich selbst.

// Gleichverteilte Zufallszahl von 0 bis n-1
function rand(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % n;
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ids: Personen, exclusions: Paare [a, b], die sich gegenseitig nicht ziehen sollen.
// Liefert [[schenkt, bekommt], …] oder null, wenn es keine Lösung gibt.
export function drawPairs(ids, exclusions = []) {
  const blocked = new Set(exclusions.flatMap(([a, b]) => [`${a}>${b}`, `${b}>${a}`]));
  const ok = (g, r) => g !== r && !blocked.has(`${g}>${r}`);

  // Mischen, bis es passt: So ist jede erlaubte Verteilung gleich wahrscheinlich
  for (let t = 0; t < 500; t++) {
    const to = shuffle(ids);
    if (ids.every((g, i) => ok(g, to[i]))) return ids.map((g, i) => [g, to[i]]);
  }

  // Sehr viele Ausschlüsse: gezielt suchen (Matching mit Tauschketten)
  const giverOf = new Map();
  const assign = (g, seen) => {
    for (const r of shuffle(ids)) {
      if (!ok(g, r) || seen.has(r)) continue;
      seen.add(r);
      if (!giverOf.has(r) || assign(giverOf.get(r), seen)) {
        giverOf.set(r, g);
        return true;
      }
    }
    return false;
  };
  for (const g of shuffle(ids)) if (!assign(g, new Set())) return null;
  return [...giverOf].map(([r, g]) => [g, r]);
}
