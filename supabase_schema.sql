-- ============================================
-- Hostel Management Portal - Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension (usually already enabled)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==================
-- ROOMS TABLE
-- ==================
CREATE TABLE IF NOT EXISTS rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_no TEXT NOT NULL,
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  occupied INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==================
-- STUDENTS TABLE
-- ==================
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==================
-- COMPLAINTS TABLE
-- ==================
CREATE TABLE IF NOT EXISTS complaints (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  issue TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==================
-- SAMPLE DATA
-- ==================

-- Insert sample rooms
INSERT INTO rooms (room_no, capacity, occupied) VALUES
  ('101', 4, 2),
  ('102', 3, 1),
  ('103', 2, 2),
  ('201', 4, 0),
  ('202', 3, 3),
  ('203', 2, 1),
  ('301', 4, 3),
  ('302', 3, 0);

-- Insert sample students
INSERT INTO students (name, room_id) VALUES
  ('Aisha Khan',      (SELECT id FROM rooms WHERE room_no = '101' LIMIT 1)),
  ('Rahul Sharma',    (SELECT id FROM rooms WHERE room_no = '101' LIMIT 1)),
  ('Priya Patel',     (SELECT id FROM rooms WHERE room_no = '102' LIMIT 1)),
  ('Vikram Singh',    (SELECT id FROM rooms WHERE room_no = '103' LIMIT 1)),
  ('Neha Gupta',      (SELECT id FROM rooms WHERE room_no = '103' LIMIT 1)),
  ('Arjun Mehta',     (SELECT id FROM rooms WHERE room_no = '202' LIMIT 1)),
  ('Sneha Reddy',     (SELECT id FROM rooms WHERE room_no = '202' LIMIT 1)),
  ('Karan Joshi',     (SELECT id FROM rooms WHERE room_no = '202' LIMIT 1)),
  ('Divya Nair',      (SELECT id FROM rooms WHERE room_no = '203' LIMIT 1)),
  ('Rohan Desai',     (SELECT id FROM rooms WHERE room_no = '301' LIMIT 1)),
  ('Anjali Verma',    (SELECT id FROM rooms WHERE room_no = '301' LIMIT 1)),
  ('Siddharth Roy',   (SELECT id FROM rooms WHERE room_no = '301' LIMIT 1));

-- Insert sample complaints
INSERT INTO complaints (student_id, issue, status) VALUES
  ((SELECT id FROM students WHERE name = 'Aisha Khan' LIMIT 1),    'Water leakage in bathroom',        'pending'),
  ((SELECT id FROM students WHERE name = 'Rahul Sharma' LIMIT 1),  'Broken window latch',              'resolved'),
  ((SELECT id FROM students WHERE name = 'Priya Patel' LIMIT 1),   'WiFi not working in room',         'pending'),
  ((SELECT id FROM students WHERE name = 'Vikram Singh' LIMIT 1),  'Electrical socket malfunction',     'pending'),
  ((SELECT id FROM students WHERE name = 'Arjun Mehta' LIMIT 1),   'AC not cooling properly',          'resolved'),
  ((SELECT id FROM students WHERE name = 'Sneha Reddy' LIMIT 1),   'Door lock is jammed',              'pending');
