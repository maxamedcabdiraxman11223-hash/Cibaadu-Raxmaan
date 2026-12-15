-- ============================================================================
-- BADE ACADEMY - MADARASATU CIBAADU RAXMAAN (SUPABASE DATABASE SCHEMA)
-- Ku dhex orod koodhkan qaybta SQL Editor ee Supabase
-- ============================================================================

-- 1. Miiska Xalqadaha / Fasallada (Classes)
CREATE TABLE IF NOT EXISTS classes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    teacher_name TEXT NOT NULL,
    schedule TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Miiska Ardayda (Students)
CREATE TABLE IF NOT EXISTS students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    parent_phone TEXT NOT NULL,
    class_id UUID REFERENCES classes(id) ON DELETE SET NULL,
    monthly_fee NUMERIC DEFAULT 15,
    fee_status TEXT DEFAULT 'Unpaid',
    joined_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Miiska Macallimiinta (Teachers)
CREATE TABLE IF NOT EXISTS teachers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    subject TEXT NOT NULL,
    salary NUMERIC DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Miiska Xaadirinta (Attendance)
CREATE TABLE IF NOT EXISTS attendance (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    attendance_date DATE DEFAULT CURRENT_DATE,
    status TEXT NOT NULL DEFAULT 'Present', -- 'Present', 'Absent', 'Late'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(student_id, attendance_date)
);

-- Xog Tusaale ah (Sample Data) si aad u tijaabiso isla markaaba
INSERT INTO classes (name, teacher_name, schedule) VALUES
('Xalqada Abu Bakar Al-Siddiiq', 'Sheekh Maxamed Cali', 'Subaxnimo (7:00 - 10:00)'),
('Xalqada Cumar Bin Khadaab', 'Macallin Axmed Yuusuf', 'Galabnimo (3:30 - 5:30)');
