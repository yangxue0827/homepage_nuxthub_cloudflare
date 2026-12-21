CREATE TABLE IF NOT EXISTS visitor_daily (
  country TEXT NOT NULL,
  day TEXT NOT NULL,
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (country, day)
);

CREATE INDEX IF NOT EXISTS idx_visitor_daily_day
ON visitor_daily(day);