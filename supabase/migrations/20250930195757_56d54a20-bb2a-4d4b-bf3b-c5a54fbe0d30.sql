-- Create a helper function to create demo lawyer accounts
-- This inserts into auth.users first, then the trigger will create profiles automatically

-- Insert demo users into auth.users (bypassing normal auth flow for demo purposes)
-- Note: These are demo accounts with placeholder passwords that won't work for actual login
INSERT INTO auth.users (
  id,
  instance_id,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  role,
  aud
) VALUES
(
  '11111111-1111-1111-1111-111111111111',
  '00000000-0000-0000-0000-000000000000',
  'ivan.petrov@law.bg',
  crypt('demo123456', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Адв. Иван Петров","user_type":"lawyer"}',
  now(),
  now(),
  'authenticated',
  'authenticated'
),
(
  '22222222-2222-2222-2222-222222222222',
  '00000000-0000-0000-0000-000000000000',
  'maria.dimitrova@legal.bg',
  crypt('demo123456', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Адв. Мария Димитрова","user_type":"lawyer"}',
  now(),
  now(),
  'authenticated',
  'authenticated'
),
(
  '33333333-3333-3333-3333-333333333333',
  '00000000-0000-0000-0000-000000000000',
  'georgi.ivanov@advokatska.bg',
  crypt('demo123456', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Адв. Георги Иванов","user_type":"lawyer"}',
  now(),
  now(),
  'authenticated',
  'authenticated'
);

-- Update the profiles that were auto-created by the trigger
UPDATE public.profiles SET phone = '+359 88 123 4567' WHERE id = '11111111-1111-1111-1111-111111111111';
UPDATE public.profiles SET phone = '+359 87 234 5678' WHERE id = '22222222-2222-2222-2222-222222222222';
UPDATE public.profiles SET phone = '+359 89 345 6789' WHERE id = '33333333-3333-3333-3333-333333333333';

-- Insert their lawyer details
INSERT INTO public.lawyer_details (profile_id, specializations, regions, experience_years, consultation_fee, education, languages, bio, created_at, updated_at) VALUES
(
  '11111111-1111-1111-1111-111111111111',
  ARRAY['Наказателно право', 'Гражданско право', 'Административно право'],
  ARRAY['София'],
  15,
  150.00,
  'Юридически факултет, Софийски университет "Св. Климент Охридски"',
  ARRAY['Български', 'Английски', 'Немски'],
  'Опитен адвокат с над 15 години практика в областта на наказателното и гражданското право. Специализиран в защита на обвиняеми и водене на сложни граждански дела.',
  now(),
  now()
),
(
  '22222222-2222-2222-2222-222222222222',
  ARRAY['Семейно право', 'Трудово право', 'Имотно право'],
  ARRAY['Варна'],
  8,
  120.00,
  'Юридически факултет, Варненски свободен университет',
  ARRAY['Български', 'Английски', 'Руски'],
  'Адвокат с фокус върху семейно и трудово право. Предоставям професионална помощ при разводи, делба на имущество и трудови спорове.',
  now(),
  now()
),
(
  '33333333-3333-3333-3333-333333333333',
  ARRAY['Търговско право', 'Данъчно право', 'Гражданско право'],
  ARRAY['София', 'Варна'],
  12,
  180.00,
  'Юридически факултет, Пловдивски университет "Паисий Хилендарски"',
  ARRAY['Български', 'Английски'],
  'Специалист в корпоративното и данъчното право. Консултирам фирми и предприятия по въпроси на търговското законодателство и данъчно оптимизиране.',
  now(),
  now()
);