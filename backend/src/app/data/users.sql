-- Active: 1796320506175@@127.0.0.1@3306@mysql

create database IF NOT EXISTS tutorly
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_hungarian_ci;

use tutorly;

CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'teacher') NOT NULL,
    account_status ENUM('active', 'suspended', 'deleted') NOT NULL DEFAULT 'active',
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    verification_code VARCHAR(64) NULL,
    verification_code_expires DATETIME NULL,
    bio TEXT NULL,
    approval_status ENUM('pending', 'approved', 'rejected') NULL,
    warning_count INT NOT NULL DEFAULT 0,
    registered_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_username (username),
    UNIQUE KEY uq_users_email (email),
    UNIQUE KEY uq_users_verification_code (verification_code),
    -- the code and its expiry are always set together (or both empty)
    CONSTRAINT chk_users_verification_code
        CHECK ((verification_code IS NULL) = (verification_code_expires IS NULL)),
    -- approval status only for teachers
    CONSTRAINT chk_users_approval_status
        CHECK (role = 'teacher' OR approval_status IS NULL),
    CONSTRAINT chk_users_warning_count
        CHECK (warning_count >= 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_hungarian_ci;

-- password: jelszo123 (argon2id hash)
INSERT INTO users (username, email, password_hash, role, email_verified)
VALUES ('student1', 'student1@test.hu', '$argon2id$v=19$m=65536,t=3,p=4$MabGJCcgHhTw4jqOGKlINg$efNH79GiprFlEkT04XGLGvWVWj2ljbtq5jeOAXGhFdo', 'student', 1);
