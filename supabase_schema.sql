-- ════════════════════════════════════════
-- Marathon Skills — Supabase SQL Schema
-- Запустите в Supabase → SQL Editor → Run
-- ════════════════════════════════════════

CREATE TABLE IF NOT EXISTS participants (
  id            BIGSERIAL PRIMARY KEY,
  user_id       TEXT NOT NULL,
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  country       TEXT,
  birth_date    DATE,
  gender        TEXT CHECK (gender IN ('male','female')),
  role          TEXT DEFAULT 'Runner' CHECK (role IN ('Runner','Coordinator','Administrator')),
  bmi           NUMERIC(5,2),
  bmi_category  TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_participants_user_id ON participants(user_id);

ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all" ON participants FOR ALL USING (true) WITH CHECK (true);

-- Тестовые данные
INSERT INTO participants (user_id,first_name,last_name,email,phone,country,birth_date,gender,role,bmi,bmi_category) VALUES
('demo','Иван','Иванов','ivanov@example.com','+7 (999) 123-45-67','Россия','1995-05-15','male','Runner',22.7,'Норма'),
('demo','Мария','Петрова','petrova@example.com','+7 (999) 234-56-78','Россия','1998-08-22','female','Runner',21.3,'Норма'),
('demo','Алексей','Сидоров','sidorov@example.com','+7 (999) 345-67-89','Россия','1992-03-10','male','Coordinator',25.1,'Избыточный вес'),
('demo','Екатерина','Кузнецова','kuznetsova@example.com','+7 (999) 456-78-90','Россия','1996-07-05','female','Runner',19.8,'Норма'),
('demo','Дмитрий','Попов','popov@example.com','+7 (999) 567-89-01','Россия','1991-11-30','male','Administrator',27.3,'Избыточный вес'),
('demo','Anna','Schmidt','schmidt@example.de','+49 151 234-56-78','Германия','1993-04-18','female','Runner',23.5,'Норма'),
('demo','John','Smith','smith@example.com','+1 (555) 678-90-12','США','1989-09-25','male','Runner',24.8,'Норма'),
('demo','Sophie','Martin','martin@example.fr','+33 6 78 90 12 34','Франция','1997-01-14','female','Coordinator',20.2,'Норма'),
('demo','Сергей','Волков','volkov@example.com','+7 (999) 901-23-45','Россия','1994-06-03','male','Runner',26.4,'Избыточный вес'),
('demo','Ольга','Белова','belova@example.com','+7 (999) 012-34-56','Россия','2000-12-07','female','Runner',18.9,'Норма'),
('demo','James','Brown','brown@example.com','+1 (555) 111-22-33','США','1988-07-20','male','Coordinator',28.1,'Избыточный вес'),
('demo','Lena','Müller','muller@example.de','+49 172 345-67-89','Германия','1999-03-29','female','Runner',22.0,'Норма');
