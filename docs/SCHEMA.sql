-- Database Schema for Doctor-Patient Platform

-- Enums
CREATE TYPE user_role AS ENUM ('admin', 'doctor', 'patient');
CREATE TYPE poll_status AS ENUM ('active', 'closed');

-- Users Table (Master Record)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    mattermost_id VARCHAR(50), -- ID from Mattermost System
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Doctor-Patient Relationships
CREATE TABLE care_teams (
    id SERIAL PRIMARY KEY,
    doctor_id INTEGER REFERENCES users(id),
    patient_id INTEGER REFERENCES users(id),
    mm_channel_id VARCHAR(50), -- Mattermost Channel ID for this relation
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(doctor_id, patient_id)
);

-- Feed / Announcements
CREATE TABLE feed_posts (
    id SERIAL PRIMARY KEY,
    author_id INTEGER REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT FALSE, -- False = assigned patients only
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Polls
CREATE TABLE polls (
    id SERIAL PRIMARY KEY,
    creator_id INTEGER REFERENCES users(id),
    question TEXT NOT NULL,
    options JSONB NOT NULL, -- Array of strings ["Yes", "No", "Maybe"]
    status poll_status DEFAULT 'active',
    target_mm_channel_id VARCHAR(50), -- Optional: Link to a specific chat context
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE poll_votes (
    id SERIAL PRIMARY KEY,
    poll_id INTEGER REFERENCES polls(id),
    user_id INTEGER REFERENCES users(id),
    option_index INTEGER NOT NULL,
    voted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(poll_id, user_id)
);

-- Quizzes (Educational)
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    creator_id INTEGER REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quiz_questions (
    id SERIAL PRIMARY KEY,
    quiz_id INTEGER REFERENCES quizzes(id),
    question_text TEXT NOT NULL,
    choices JSONB NOT NULL, -- [{"id": 1, "text": "A"}, ...]
    correct_choice_id INTEGER NOT NULL
);

CREATE TABLE quiz_results (
    id SERIAL PRIMARY KEY,
    quiz_id INTEGER REFERENCES quizzes(id),
    user_id INTEGER REFERENCES users(id),
    score INTEGER NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Voice Transcripts
CREATE TABLE transcripts (
    id SERIAL PRIMARY KEY,
    consultation_id VARCHAR(50), -- Could be MM Channel ID or internal ID
    doctor_id INTEGER REFERENCES users(id),
    patient_id INTEGER REFERENCES users(id),
    raw_audio_url VARCHAR(255), -- Path to stored file (secure internal storage)
    transcript_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_care_teams_doctor ON care_teams(doctor_id);
CREATE INDEX idx_care_teams_patient ON care_teams(patient_id);
