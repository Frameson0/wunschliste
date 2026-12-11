-- Wichtel-Lose: Wer beschenkt in einer Gruppe wen?
-- Die Paare gibt der Server nur an die Person heraus, die das Los gezogen hat, und an die Verwaltung nur auf ausdrücklichen Wunsch.
CREATE TABLE IF NOT EXISTS draws (
  round_id    INTEGER NOT NULL REFERENCES rounds(id) ON DELETE CASCADE,
  giver_id    INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  receiver_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  revealed_at TEXT,
  PRIMARY KEY (round_id, giver_id),
  UNIQUE (round_id, receiver_id)
);

-- Wer sich gegenseitig nicht ziehen soll (z. B. Paare)
CREATE TABLE IF NOT EXISTS draw_exclusions (
  round_id INTEGER NOT NULL REFERENCES rounds(id) ON DELETE CASCADE,
  a_id     INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  b_id     INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  PRIMARY KEY (round_id, a_id, b_id)
);
