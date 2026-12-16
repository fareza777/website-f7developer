CREATE TABLE game_likes (
  game TEXT NOT NULL,
  voter TEXT NOT NULL,
  created INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (game, voter)
) WITHOUT ROWID;
CREATE INDEX latest_like ON game_likes (game, created DESC);

-- Keep reads proportional to catalogue size, even for very popular games.
CREATE TABLE game_counts (
  game TEXT PRIMARY KEY,
  total INTEGER NOT NULL CHECK (total >= 0)
) WITHOUT ROWID;
CREATE TRIGGER count_like AFTER INSERT ON game_likes BEGIN
  INSERT INTO game_counts (game, total) VALUES (NEW.game, 1)
  ON CONFLICT (game) DO UPDATE SET total = total + 1;
END;
CREATE TRIGGER count_unlike AFTER DELETE ON game_likes BEGIN
  UPDATE game_counts SET total = total - 1 WHERE game = OLD.game;
END;
