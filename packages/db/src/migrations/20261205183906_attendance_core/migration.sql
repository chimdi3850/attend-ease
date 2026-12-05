CREATE TABLE `attendance` (
	`id` text PRIMARY KEY,
	`session_id` text NOT NULL,
	`student_id` text,
	`qr_token_id` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`claim_secret` text NOT NULL UNIQUE,
	`checked_in_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`confirmed_at` integer,
	`distance_m` real,
	`accuracy_m` real,
	`lat` real,
	`lng` real,
	`affiliation` text,
	CONSTRAINT `fk_attendance_session_id_class_session_id_fk` FOREIGN KEY (`session_id`) REFERENCES `class_session`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_attendance_student_id_user_id_fk` FOREIGN KEY (`student_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_attendance_qr_token_id_qr_token_id_fk` FOREIGN KEY (`qr_token_id`) REFERENCES `qr_token`(`id`) ON DELETE SET NULL
);
--> statement-breakpoint
CREATE TABLE `qr_token` (
	`id` text PRIMARY KEY,
	`session_id` text NOT NULL,
	`token` text NOT NULL UNIQUE,
	`issued_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`expires_at` integer NOT NULL,
	`max_uses` integer NOT NULL,
	`use_count` integer DEFAULT 0 NOT NULL,
	CONSTRAINT `fk_qr_token_session_id_class_session_id_fk` FOREIGN KEY (`session_id`) REFERENCES `class_session`(`id`) ON DELETE CASCADE,
	CONSTRAINT "qr_token_use_count_ck" CHECK("use_count" >= 0 AND "use_count" <= "max_uses")
);
--> statement-breakpoint
CREATE TABLE `class_session` (
	`id` text PRIMARY KEY,
	`public_code` text NOT NULL UNIQUE,
	`lecturer_id` text NOT NULL,
	`course_id` text NOT NULL,
	`starts_at` integer NOT NULL,
	`ends_at` integer NOT NULL,
	`status` text DEFAULT 'scheduled' NOT NULL,
	`started_at` integer,
	`ended_at` integer,
	`anchor_lat` real,
	`anchor_lng` real,
	`anchor_accuracy_m` real,
	`qr_ttl_seconds` integer,
	`qr_max_uses` integer,
	`qr_grace_seconds` integer,
	`radius_m` integer,
	`max_accuracy_m` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_class_session_lecturer_id_user_id_fk` FOREIGN KEY (`lecturer_id`) REFERENCES `user`(`id`) ON DELETE RESTRICT,
	CONSTRAINT `fk_class_session_course_id_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`id`) ON DELETE RESTRICT,
	CONSTRAINT "class_session_window_ck" CHECK("ends_at" > "starts_at")
);
--> statement-breakpoint
CREATE TABLE `course` (
	`id` text PRIMARY KEY,
	`university_id` text NOT NULL,
	`department_id` text,
	`code` text NOT NULL,
	`title` text NOT NULL,
	`created_by` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_course_university_id_university_id_fk` FOREIGN KEY (`university_id`) REFERENCES `university`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_course_department_id_department_id_fk` FOREIGN KEY (`department_id`) REFERENCES `department`(`id`) ON DELETE SET NULL,
	CONSTRAINT `fk_course_created_by_user_id_fk` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON DELETE SET NULL
);
--> statement-breakpoint
CREATE TABLE `department` (
	`id` text PRIMARY KEY,
	`faculty_id` text NOT NULL,
	`name` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_department_faculty_id_faculty_id_fk` FOREIGN KEY (`faculty_id`) REFERENCES `faculty`(`id`) ON DELETE CASCADE,
	CONSTRAINT `department_faculty_name_uq` UNIQUE(`faculty_id`,`name`)
);
--> statement-breakpoint
CREATE TABLE `faculty` (
	`id` text PRIMARY KEY,
	`university_id` text NOT NULL,
	`name` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_faculty_university_id_university_id_fk` FOREIGN KEY (`university_id`) REFERENCES `university`(`id`) ON DELETE CASCADE,
	CONSTRAINT `faculty_university_name_uq` UNIQUE(`university_id`,`name`)
);
--> statement-breakpoint
CREATE TABLE `university` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL UNIQUE,
	`short_name` text UNIQUE,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `attendance_policy` (
	`id` text PRIMARY KEY,
	`university_id` text UNIQUE,
	`qr_ttl_seconds` integer DEFAULT 30 NOT NULL,
	`qr_max_uses` integer DEFAULT 15 NOT NULL,
	`qr_grace_seconds` integer DEFAULT 5 NOT NULL,
	`radius_m` integer DEFAULT 75 NOT NULL,
	`max_accuracy_m` integer DEFAULT 100 NOT NULL,
	`pending_claim_ttl_seconds` integer DEFAULT 600 NOT NULL,
	`late_grace_minutes` integer DEFAULT 15 NOT NULL,
	`updated_by` text,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_attendance_policy_university_id_university_id_fk` FOREIGN KEY (`university_id`) REFERENCES `university`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_attendance_policy_updated_by_user_id_fk` FOREIGN KEY (`updated_by`) REFERENCES `user`(`id`) ON DELETE SET NULL
);
--> statement-breakpoint
CREATE TABLE `profile` (
	`id` text PRIMARY KEY,
	`user_id` text NOT NULL UNIQUE,
	`kind` text NOT NULL,
	`university_id` text NOT NULL,
	`faculty_id` text NOT NULL,
	`department_id` text NOT NULL,
	`identifier` text NOT NULL,
	`verified_at` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_profile_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_profile_university_id_university_id_fk` FOREIGN KEY (`university_id`) REFERENCES `university`(`id`) ON DELETE RESTRICT,
	CONSTRAINT `fk_profile_faculty_id_faculty_id_fk` FOREIGN KEY (`faculty_id`) REFERENCES `faculty`(`id`) ON DELETE RESTRICT,
	CONSTRAINT `fk_profile_department_id_department_id_fk` FOREIGN KEY (`department_id`) REFERENCES `department`(`id`) ON DELETE RESTRICT
);
--> statement-breakpoint
CREATE UNIQUE INDEX `attendance_session_student_uq` ON `attendance` (`session_id`,`student_id`);--> statement-breakpoint
CREATE INDEX `attendance_session_status_idx` ON `attendance` (`session_id`,`status`);--> statement-breakpoint
CREATE INDEX `attendance_student_idx` ON `attendance` (`student_id`);--> statement-breakpoint
CREATE INDEX `qr_token_session_expires_idx` ON `qr_token` (`session_id`,`expires_at`);--> statement-breakpoint
CREATE INDEX `class_session_lecturer_starts_idx` ON `class_session` (`lecturer_id`,`starts_at`);--> statement-breakpoint
CREATE INDEX `class_session_course_idx` ON `class_session` (`course_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `course_university_code_uq` ON `course` (`university_id`,`code`);--> statement-breakpoint
CREATE INDEX `course_department_idx` ON `course` (`department_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `profile_identity_uq` ON `profile` (`university_id`,`kind`,`identifier`);--> statement-breakpoint
CREATE INDEX `profile_department_idx` ON `profile` (`department_id`);
--> statement-breakpoint
INSERT INTO `attendance_policy` (`id`) VALUES ('global');
