CREATE TABLE IF NOT EXISTS `metainfo` (
	`scholar_id` text PRIMARY KEY NOT NULL,
	`citedby` integer DEFAULT 0 NOT NULL,
	`hindex` integer DEFAULT 0 NOT NULL,
	`updated` text NOT NULL
);
