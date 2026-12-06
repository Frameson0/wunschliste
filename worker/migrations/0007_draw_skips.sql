-- Wer in einer Gruppe einen Wunschzettel hat, aber nicht mitwichtelt (z. B. Kinder)
CREATE TABLE IF NOT EXISTS draw_skips (
  round_id  INTEGER NOT NULL REFERENCES rounds(id) ON DELETE CASCADE,
  person_id INTEGER NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  PRIMARY KEY (round_id, person_id)
);
