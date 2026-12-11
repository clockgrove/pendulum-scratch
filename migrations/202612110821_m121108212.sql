-- A per-note counter that `notes bump-m121108212 <id>` increments.
ALTER TABLE notes ADD COLUMN m121108212_count INTEGER NOT NULL DEFAULT 0;
