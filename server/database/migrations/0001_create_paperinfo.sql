CREATE TABLE IF NOT EXISTS `paperinfo` (
	`gid` text PRIMARY KEY NOT NULL,
	`num_citations` integer DEFAULT 0 NOT NULL
);
