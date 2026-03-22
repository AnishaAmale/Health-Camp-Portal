-- ============================================
--  Health Camp Portal - Database Schema
--  Database: healthcamp_db
-- ============================================
-- NOTE: CREATE DATABASE and USE are handled
-- automatically by db.js initDatabase().
-- Do NOT add them here — the pool is already
-- scoped to healthcamp_db when this runs.

-- ============================================
--  Users Table (Login & Registration)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    age INT,
    gender ENUM('male', 'female', 'other'),
    address TEXT,
    role ENUM('user', 'admin', 'doctor') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
--  Camps Table
-- ============================================
CREATE TABLE IF NOT EXISTS camps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    date DATE NOT NULL,
    location VARCHAR(255) NOT NULL,
    image VARCHAR(500),
    short_description TEXT,
    services JSON,
    doctors JSON,
    schedule VARCHAR(100),
    max_participants INT DEFAULT 100,
    status ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
--  Registrations Table (Camp Registration)
-- ============================================
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    camp_id INT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    age INT,
    gender ENUM('male', 'female', 'other'),
    address TEXT,
    medical_history TEXT,
    emergency_contact VARCHAR(20),
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (camp_id) REFERENCES camps(id) ON DELETE CASCADE
);

-- ============================================
--  Contact Messages Table
-- ============================================
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
--  Doctors Table
-- ============================================
CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    image VARCHAR(500),
    phone VARCHAR(20),
    email VARCHAR(100),
    experience_years INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
--  Insert Sample Data
-- ============================================

-- Sample Camps
INSERT IGNORE INTO camps (id, title, date, location, image, short_description, services, doctors, schedule) VALUES
(1, 'Free General Health Checkup', '2024-04-15', 'City Community Center, NY',
 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
 'Our flagship comprehensive health screening program. We provide full-body checkups, including blood pressure monitoring, BMI assessment, and private consultations with experienced general physicians to discuss any health concerns.',
 '["Blood Pressure Monitoring", "Sugar Level Check", "General Physician Consultation", "BMI & Weight Management", "Basic Nutritional Advice"]',
 '["Dr. Sarah Smith (General Physician)", "Dr. John Doe (Cardiologist)"]',
 '9:00 AM - 5:00 PM'),

(2, 'Vision & Eye Care Camp', '2024-04-22', 'Lions Club Hall, CA',
 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800',
 'Specialized eye care initiative focusing on early detection of vision problems. Services include professional eye exams, cataract screenings, and free distribution of prescription spectacles for the elderly and those in need.',
 '["Professional Vision Test", "Cataract Screening", "Glaucoma Check", "Prescription Spectacles", "Eye Health Education"]',
 '["Dr. Emily Chen (Ophthalmologist)", "Dr. James Wilson (Optometrist)"]',
 '10:00 AM - 4:00 PM'),

(3, 'Free Blood Donation & Test Camp', '2024-05-10', 'Red Cross Building, TX',
 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=800',
 'A dual-purpose camp dedicated to saving lives through blood donation while providing donors with free basic blood panel tests. Get insights into your blood group, hemoglobin levels, and blood sugar stats.',
 '["Safe Blood Donation", "Hemoglobin Level Test", "Blood Grouping", "Diabetes Screening", "Post-Donation Care"]',
 '["Dr. Alan Walker (Pathologist)", "Nurse Rachel", "Nurse David"]',
 '8:00 AM - 2:00 PM'),

(4, 'Dental Hygiene Camp', '2024-05-18', 'Green Valley School, WA',
 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
 'Promoting oral health awareness in the community. Our dental team provides professional scaling, comprehensive cavity checkups, and demonstrations on proper brushing and flossing techniques for children and adults.',
 '["Professional Scaling", "Cavity Checkup", "Dental Consultation", "Fluoride Treatment", "Oral Hygiene Workshop"]',
 '["Dr. Michael Brown (Dentist)", "Dr. Lisa Ray (Periodontist)"]',
 '9:00 AM - 3:00 PM'),

(5, 'Pediatric Wellness Drive', '2024-06-05', 'St. Jude Children\'s Park, FL',
 'https://images.unsplash.com/photo-1581594632702-52c1137c0516?auto=format&fit=crop&q=80&w=800',
 'A specialized healthcare camp for children. We focus on growth monitoring, vaccination reviews, and pediatric consultations to ensure the healthy development of the next generation.',
 '["Growth Monitoring", "Vaccination Review", "Pediatric Consultation", "Child Psychology", "Nutrition for Kids"]',
 '["Dr. Robert Miller (Pediatrician)", "Dr. Susan Lee (Nutritionist)"]',
 '10:00 AM - 4:00 PM'),

(6, 'Cardiac Health Screening', '2024-06-12', 'Heart Institute Plaza, NJ',
 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800',
 'Prioritize your heart health with our advanced screening camp. Includes ECG services, cholesterol profiling, and stress management advice from top cardiologists in the state.',
 '["ECG Monitoring", "Cholesterol Profiling", "Stress Assessment", "Lifestyle Counseling", "Heart Risk Analysis"]',
 '["Dr. John Doe (Cardiologist)", "Dr. Kevin Hard (Fitness Specialist)"]',
 '9:00 AM - 6:00 PM'),

(7, 'Women\'s Health & Wellness', '2024-06-20', 'Hope Women\'s Center, IL',
 'https://images.unsplash.com/photo-1590611357124-422240ed1012?auto=format&fit=crop&q=80&w=800',
 'A dedicated space for women\'s healthcare. This camp provides gynecological consultations, bone density screenings, and wellness workshops tailored specifically for women of all ages.',
 '["Gynecological Consultation", "Bone Density Test", "Anemia Screening", "Wellness Workshop", "Maternal Health Guidance"]',
 '["Dr. Sarah Smith (General Physician)", "Dr. Nancy Adams (Gynecologist)"]',
 '9:00 AM - 4:00 PM'),

(8, 'Senior Citizens Ortho Clinic', '2024-07-02', 'Heritage Retirement Village, PA',
 'https://images.unsplash.com/photo-1516703991611-7a53eba462ba?auto=format&fit=crop&q=80&w=800',
 'Focusing on the mobility and musculoskeletal health of our seniors. Expert orthopedists will consult on joint pain, arthritis management, and provide physiotherapy recommendations.',
 '["Joint Pain Consultation", "Arthritis Screening", "Physiotherapy Advice", "Mobility Aid Consultation", "Calcium Intake Review"]',
 '["Dr. Paul George (Orthopedist)", "Dr. Mark Spencer (Physiotherapist)"]',
 '10:00 AM - 3:00 PM');

-- Sample Doctors
INSERT IGNORE INTO doctors (id, name, specialization, image) VALUES
(1, 'Dr. Sarah Smith', 'General Physician', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'),
(2, 'Dr. John Doe', 'Cardiologist', 'https://images.unsplash.com/photo-1612349317150-e410f624c427?auto=format&fit=crop&q=80&w=400'),
(3, 'Dr. Emily Chen', 'Ophthalmologist', 'https://images.unsplash.com/photo-1594824436951-7f1231615828?auto=format&fit=crop&q=80&w=400'),
(4, 'Dr. Michael Brown', 'Dentist', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400');

-- Schema ready.
