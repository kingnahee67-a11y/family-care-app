-- Family Care App Database Schema for Supabase
-- ให้รันคำสั่งเหล่านี้ใน Supabase SQL Editor

-- Enable RLS (Row Level Security)
ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

-- Users table - เก็บข้อมูลผู้ใช้
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  email TEXT,
  avatar_url TEXT,
  user_mode TEXT NOT NULL CHECK (user_mode IN ('elderly', 'family')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Exercise Records table - บันทึกการออกกำลังกาย
CREATE TABLE exercise_records (
  id UUID DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  exercise_type TEXT NOT NULL,
  duration INTEGER NOT NULL, -- in minutes
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  fatigue_level INTEGER NOT NULL CHECK (fatigue_level >= 1 AND fatigue_level <= 5),
  notes TEXT,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Health Records table - บันทึกข้อมูลสุขภาพ
CREATE TABLE health_records (
  id UUID DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  weight DECIMAL(5,2),
  blood_pressure_systolic INTEGER,
  blood_pressure_diastolic INTEGER,
  heart_rate INTEGER,
  blood_sugar INTEGER,
  temperature DECIMAL(4,2),
  notes TEXT,
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Family Connections table - เชื่อมต่อครอบครัว
CREATE TABLE family_connections (
  id UUID DEFAULT gen_random_uuid(),
  elderly_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  family_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  relationship TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id),
  UNIQUE(elderly_user_id, family_user_id)
);

-- Messages table - ข้อความในครอบครัว
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  family_group_id UUID,
  content TEXT NOT NULL,
  message_type TEXT NOT NULL DEFAULT 'text' CHECK (message_type IN ('text', 'urgent', 'image', 'voice')),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Notifications table - การแจ้งเตือน
CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('exercise', 'checkup', 'medication', 'family_message')),
  is_read BOOLEAN DEFAULT FALSE,
  scheduled_for TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Indexes for better performance
CREATE INDEX idx_exercise_records_user_id ON exercise_records(user_id);
CREATE INDEX idx_exercise_records_completed_at ON exercise_records(completed_at DESC);
CREATE INDEX idx_health_records_user_id ON health_records(user_id);
CREATE INDEX idx_health_records_recorded_at ON health_records(recorded_at DESC);
CREATE INDEX idx_family_connections_elderly_user_id ON family_connections(elderly_user_id);
CREATE INDEX idx_family_connections_family_user_id ON family_connections(family_user_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- Row Level Security Policies

-- Users policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Exercise records policies
ALTER TABLE exercise_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own exercise records" ON exercise_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own exercise records" ON exercise_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Family members can view exercise records" ON exercise_records FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM family_connections fc 
    WHERE (fc.elderly_user_id = exercise_records.user_id AND fc.family_user_id = auth.uid())
    OR (fc.family_user_id = exercise_records.user_id AND fc.elderly_user_id = auth.uid())
    AND fc.status = 'accepted'
  )
);

-- Health records policies
ALTER TABLE health_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own health records" ON health_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own health records" ON health_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Family members can view health records" ON health_records FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM family_connections fc 
    WHERE (fc.elderly_user_id = health_records.user_id AND fc.family_user_id = auth.uid())
    OR (fc.family_user_id = health_records.user_id AND fc.elderly_user_id = auth.uid())
    AND fc.status = 'accepted'
  )
);

-- Family connections policies
ALTER TABLE family_connections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their family connections" ON family_connections FOR SELECT USING (
  auth.uid() = elderly_user_id OR auth.uid() = family_user_id
);
CREATE POLICY "Users can create family connections" ON family_connections FOR INSERT WITH CHECK (
  auth.uid() = elderly_user_id OR auth.uid() = family_user_id
);
CREATE POLICY "Users can update their family connections" ON family_connections FOR UPDATE USING (
  auth.uid() = elderly_user_id OR auth.uid() = family_user_id
);

-- Messages policies
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their messages" ON messages FOR SELECT USING (
  auth.uid() = sender_id OR auth.uid() = receiver_id
);
CREATE POLICY "Users can send messages" ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Users can update their messages" ON messages FOR UPDATE USING (
  auth.uid() = sender_id OR auth.uid() = receiver_id
);

-- Notifications policies
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert notifications" ON notifications FOR INSERT WITH CHECK (TRUE); -- Allow system to create notifications
CREATE POLICY "Users can update their notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- Functions for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable realtime for tables
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE family_connections;

-- Insert some sample data (optional)
-- You can run this after setting up your first user
/*
-- Sample elderly user
INSERT INTO users (id, name, phone, user_mode) VALUES 
('00000000-0000-0000-0000-000000000001', 'คุณสมชาย', '0812345678', 'elderly');

-- Sample family member
INSERT INTO users (id, name, phone, user_mode) VALUES 
('00000000-0000-0000-0000-000000000002', 'สมหญิง (ลูกสาว)', '0887654321', 'family');

-- Sample family connection
INSERT INTO family_connections (elderly_user_id, family_user_id, relationship, status) VALUES 
('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'daughter', 'accepted');
*/