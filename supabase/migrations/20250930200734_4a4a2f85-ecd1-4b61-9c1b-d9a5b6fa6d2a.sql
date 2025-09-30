-- Insert 20 more demo lawyer accounts into auth.users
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
('44444444-4444-4444-4444-444444444444', '00000000-0000-0000-0000-000000000000', 'elena.stoeva@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Елена Стоева","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('55555555-5555-5555-5555-555555555555', '00000000-0000-0000-0000-000000000000', 'dimitar.georgiev@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Димитър Георгиев","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('66666666-6666-6666-6666-666666666666', '00000000-0000-0000-0000-000000000000', 'svetlana.mihailova@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Светлана Михайлова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('77777777-7777-7777-7777-777777777777', '00000000-0000-0000-0000-000000000000', 'nikolay.petkov@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Николай Петков","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('88888888-8888-8888-8888-888888888888', '00000000-0000-0000-0000-000000000000', 'vesela.todorova@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Весела Тодорова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('99999999-9999-9999-9999-999999999999', '00000000-0000-0000-0000-000000000000', 'plamen.vasilev@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Пламен Василев","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '00000000-0000-0000-0000-000000000000', 'marina.ivanova@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Марина Иванова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '00000000-0000-0000-0000-000000000000', 'stefan.dimitrov@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Стефан Димитров","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '00000000-0000-0000-0000-000000000000', 'daniela.koleva@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Даниела Колева","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', '00000000-0000-0000-0000-000000000000', 'hristo.angelov@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Христо Ангелов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '00000000-0000-0000-0000-000000000000', 'gergana.stoyanova@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Гергана Стоянова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', '00000000-0000-0000-0000-000000000000', 'valentin.kirilov@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Валентин Кирилов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('10101010-1010-1010-1010-101010101010', '00000000-0000-0000-0000-000000000000', 'antoaneta.nikolova@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Антоанета Николова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('20202020-2020-2020-2020-202020202020', '00000000-0000-0000-0000-000000000000', 'boris.yordanov@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Борис Йорданов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('30303030-3030-3030-3030-303030303030', '00000000-0000-0000-0000-000000000000', 'radostina.ilieva@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Радостина Илиева","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('40404040-4040-4040-4040-404040404040', '00000000-0000-0000-0000-000000000000', 'kiril.borisov@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Кирил Борисов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('50505050-5050-5050-5050-505050505050', '00000000-0000-0000-0000-000000000000', 'desislava.miteva@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Десислава Митева","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('60606060-6060-6060-6060-606060606060', '00000000-0000-0000-0000-000000000000', 'rosen.hristov@advokatska.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Росен Христов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('70707070-7070-7070-7070-707070707070', '00000000-0000-0000-0000-000000000000', 'silvia.aleksandrova@law.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Силвия Александрова","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated'),
('80808080-8080-8080-8080-808080808080', '00000000-0000-0000-0000-000000000000', 'yavor.ivanov@legal.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Адв. Явор Иванов","user_type":"lawyer"}', now(), now(), 'authenticated', 'authenticated');

-- Update their phone numbers
UPDATE public.profiles SET phone = '+359 88 234 5678' WHERE id = '44444444-4444-4444-4444-444444444444';
UPDATE public.profiles SET phone = '+359 87 345 6789' WHERE id = '55555555-5555-5555-5555-555555555555';
UPDATE public.profiles SET phone = '+359 89 456 7890' WHERE id = '66666666-6666-6666-6666-666666666666';
UPDATE public.profiles SET phone = '+359 88 567 8901' WHERE id = '77777777-7777-7777-7777-777777777777';
UPDATE public.profiles SET phone = '+359 87 678 9012' WHERE id = '88888888-8888-8888-8888-888888888888';
UPDATE public.profiles SET phone = '+359 89 789 0123' WHERE id = '99999999-9999-9999-9999-999999999999';
UPDATE public.profiles SET phone = '+359 88 890 1234' WHERE id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
UPDATE public.profiles SET phone = '+359 87 901 2345' WHERE id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
UPDATE public.profiles SET phone = '+359 89 012 3456' WHERE id = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
UPDATE public.profiles SET phone = '+359 88 123 4567' WHERE id = 'dddddddd-dddd-dddd-dddd-dddddddddddd';
UPDATE public.profiles SET phone = '+359 87 234 5678' WHERE id = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee';
UPDATE public.profiles SET phone = '+359 89 345 6789' WHERE id = 'ffffffff-ffff-ffff-ffff-ffffffffffff';
UPDATE public.profiles SET phone = '+359 88 456 7890' WHERE id = '10101010-1010-1010-1010-101010101010';
UPDATE public.profiles SET phone = '+359 87 567 8901' WHERE id = '20202020-2020-2020-2020-202020202020';
UPDATE public.profiles SET phone = '+359 89 678 9012' WHERE id = '30303030-3030-3030-3030-303030303030';
UPDATE public.profiles SET phone = '+359 88 789 0123' WHERE id = '40404040-4040-4040-4040-404040404040';
UPDATE public.profiles SET phone = '+359 87 890 1234' WHERE id = '50505050-5050-5050-5050-505050505050';
UPDATE public.profiles SET phone = '+359 89 901 2345' WHERE id = '60606060-6060-6060-6060-606060606060';
UPDATE public.profiles SET phone = '+359 88 012 3456' WHERE id = '70707070-7070-7070-7070-707070707070';
UPDATE public.profiles SET phone = '+359 87 123 4567' WHERE id = '80808080-8080-8080-8080-808080808080';

-- Insert their lawyer details
INSERT INTO public.lawyer_details (profile_id, specializations, regions, experience_years, consultation_fee, education, languages, bio) VALUES
('44444444-4444-4444-4444-444444444444', ARRAY['Семейно право', 'Наследствено право'], ARRAY['София'], 10, 140.00, 'Юридически факултет, Софийски университет', ARRAY['Български', 'Английски'], 'Специалист в семейното и наследственото право с 10 години опит.'),
('55555555-5555-5555-5555-555555555555', ARRAY['Търговско право', 'Корпоративно право'], ARRAY['Варна'], 18, 200.00, 'Юридически факултет, ВСУ', ARRAY['Български', 'Английски', 'Немски'], 'Експерт в корпоративното право и търговски сделки.'),
('66666666-6666-6666-6666-666666666666', ARRAY['Трудово право', 'Осигурително право'], ARRAY['София'], 7, 110.00, 'Юридически факултет, УНСС', ARRAY['Български', 'Английски'], 'Защитавам правата на работници и служители в трудови спорове.'),
('77777777-7777-7777-7777-777777777777', ARRAY['Наказателно право', 'Процесуално право'], ARRAY['Пловдив'], 22, 180.00, 'Юридически факултет, ПУ', ARRAY['Български', 'Английски'], 'Над 20 години практика в защита по наказателни дела.'),
('88888888-8888-8888-8888-888888888888', ARRAY['Имотно право', 'Вещно право'], ARRAY['София', 'Бургас'], 9, 130.00, 'Юридически факултет, СУ', ARRAY['Български'], 'Специалист по имотни сделки и вещни права.'),
('99999999-9999-9999-9999-999999999999', ARRAY['Данъчно право', 'Административно право'], ARRAY['Варна'], 14, 160.00, 'Юридически факултет, ВСУ', ARRAY['Български', 'Английски'], 'Консултант по данъчно облагане и административни процедури.'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', ARRAY['Европейско право', 'Международно право'], ARRAY['София'], 11, 190.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски', 'Френски'], 'Специализация в европейското и международното право.'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', ARRAY['Гражданско право', 'Облигационно право'], ARRAY['Пловдив'], 16, 145.00, 'Юридически факултет, ПУ', ARRAY['Български', 'Английски'], 'Експерт в граждански спорове и договорно право.'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', ARRAY['Банково право', 'Финансово право'], ARRAY['София'], 13, 175.00, 'Юридически факултет, УНСС', ARRAY['Български', 'Английски'], 'Консултант на банки и финансови институции.'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', ARRAY['Застрахователно право', 'Обезщетения'], ARRAY['Варна'], 8, 125.00, 'Юридически факултет, ВСУ', ARRAY['Български'], 'Специалист по застрахователни претенции и обезщетения.'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', ARRAY['Интелектуална собственост', 'Авторско право'], ARRAY['София'], 12, 195.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски'], 'Защита на интелектуална собственост и авторски права.'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', ARRAY['Енергетично право', 'Екологично право'], ARRAY['София', 'Пловдив'], 10, 170.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски'], 'Консултант по енергетика и екологично законодателство.'),
('10101010-1010-1010-1010-101010101010', ARRAY['Спортно право', 'Развлечения'], ARRAY['София'], 6, 150.00, 'Юридически факултет, НБУ', ARRAY['Български', 'Английски'], 'Специализация в правото на спорта и развлеченията.'),
('20202020-2020-2020-2020-202020202020', ARRAY['Медицинско право', 'Здравеопазване'], ARRAY['Варна'], 15, 165.00, 'Юридически факултет, МУ-Варна', ARRAY['Български', 'Английски'], 'Консултант в областта на медицинското право.'),
('30303030-3030-3030-3030-303030303030', ARRAY['IT право', 'Защита на данни'], ARRAY['София'], 9, 185.00, 'Юридически факултет, ТУ-София', ARRAY['Български', 'Английски'], 'Специалист по GDPR и дигитално право.'),
('40404040-4040-4040-4040-404040404040', ARRAY['Строително право', 'Обществени поръчки'], ARRAY['Пловдив'], 17, 155.00, 'Юридически факултет, ПУ', ARRAY['Български'], 'Експерт в строителството и обществените поръчки.'),
('50505050-5050-5050-5050-505050505050', ARRAY['Търговско право', 'Несъстоятелност'], ARRAY['София'], 14, 180.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски'], 'Консултант по несъстоятелност и ликвидация.'),
('60606060-6060-6060-6060-606060606060', ARRAY['Наказателно право', 'Корупция'], ARRAY['София', 'Варна'], 20, 210.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски', 'Немски'], 'Специалист по икономически престъпления.'),
('70707070-7070-7070-7070-707070707070', ARRAY['Семейно право', 'Грижа за деца'], ARRAY['Бургас'], 11, 135.00, 'Юридически факултет, БСУ', ARRAY['Български'], 'Фокус върху правата на децата и семейството.'),
('80808080-8080-8080-8080-808080808080', ARRAY['Миграционно право', 'Визи'], ARRAY['София'], 8, 140.00, 'Юридически факултет, СУ', ARRAY['Български', 'Английски', 'Турски'], 'Помощ при имиграционни и визови процедури.');

-- Create demo client accounts for reviews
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
('c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', '00000000-0000-0000-0000-000000000000', 'client1@example.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Петър Петров","user_type":"client"}', now(), now(), 'authenticated', 'authenticated'),
('c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', '00000000-0000-0000-0000-000000000000', 'client2@example.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Анна Димитрова","user_type":"client"}', now(), now(), 'authenticated', 'authenticated'),
('c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', '00000000-0000-0000-0000-000000000000', 'client3@example.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Иван Георгиев","user_type":"client"}', now(), now(), 'authenticated', 'authenticated'),
('c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', '00000000-0000-0000-0000-000000000000', 'client4@example.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Мария Стоянова","user_type":"client"}', now(), now(), 'authenticated', 'authenticated'),
('c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', '00000000-0000-0000-0000-000000000000', 'client5@example.bg', crypt('demo123456', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Николай Иванов","user_type":"client"}', now(), now(), 'authenticated', 'authenticated');

-- Insert reviews for the new lawyers (2-4 reviews per lawyer)
INSERT INTO public.reviews (lawyer_id, client_id, rating, comment) VALUES
('44444444-4444-4444-4444-444444444444', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Отличен професионалист! Много ми помогна със семейното дело.'),
('44444444-4444-4444-4444-444444444444', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Препоръчвам на 100%! Перфектна консултация.'),
('55555555-5555-5555-5555-555555555555', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 4, 'Много компетентен адвокат по търговско право.'),
('55555555-5555-5555-5555-555555555555', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Спечелихме делото благодарение на него!'),
('55555555-5555-5555-5555-555555555555', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 5, 'Изключителен професионализъм и експертиза.'),
('66666666-6666-6666-6666-666666666666', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 4, 'Добра консултация по трудово право.'),
('66666666-6666-6666-6666-666666666666', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Много доволна от услугата!'),
('77777777-7777-7777-7777-777777777777', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Най-добрият адвокат по наказателни дела!'),
('77777777-7777-7777-7777-777777777777', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Впечатляваща защита в съда.'),
('77777777-7777-7777-7777-777777777777', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 4, 'Много опитен специалист.'),
('88888888-8888-8888-8888-888888888888', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Перфектна помощ при покупка на имот!'),
('88888888-8888-8888-8888-888888888888', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 4, 'Професионално отношение.'),
('99999999-9999-9999-9999-999999999999', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Отлична консултация по данъци.'),
('99999999-9999-9999-9999-999999999999', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Спести ми много пари!'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 5, 'Експерт в международното право.'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 4, 'Много полезна консултация.'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Спечелихме граждански иск!'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Най-добрият адвокат!'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 4, 'Добър специалист по банково право.'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 5, 'Професионална консултация.'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Получих справедливо обезщетение!'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 4, 'Добра работа.'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Защити моята интелектуална собственост.'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Изключителен експерт!'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 4, 'Полезна консултация по енергетика.'),
('10101010-1010-1010-1010-101010101010', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Перфектен за спортни договори!'),
('10101010-1010-1010-1010-101010101010', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Много доволна от услугата.'),
('20202020-2020-2020-2020-202020202020', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Най-добрият в медицинското право!'),
('20202020-2020-2020-2020-202020202020', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 4, 'Компетентен специалист.'),
('30303030-3030-3030-3030-303030303030', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 5, 'GDPR експерт! Препоръчвам.'),
('30303030-3030-3030-3030-303030303030', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Отлична защита на данни.'),
('40404040-4040-4040-4040-404040404040', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 4, 'Добър специалист по строителство.'),
('40404040-4040-4040-4040-404040404040', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Спечелихме обществената поръчка!'),
('50505050-5050-5050-5050-505050505050', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Експерт по несъстоятелност.'),
('50505050-5050-5050-5050-505050505050', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 4, 'Професионална консултация.'),
('60606060-6060-6060-6060-606060606060', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Най-добрият по икономически престъпления!'),
('60606060-6060-6060-6060-606060606060', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Впечатляваща експертиза.'),
('60606060-6060-6060-6060-606060606060', 'c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3', 5, 'Отлична защита в съда.'),
('70707070-7070-7070-7070-707070707070', 'c4c4c4c4-c4c4-c4c4-c4c4-c4c4c4c4c4c4', 5, 'Грижи се отлично за децата.'),
('70707070-7070-7070-7070-707070707070', 'c5c5c5c5-c5c5-c5c5-c5c5-c5c5c5c5c5c5', 4, 'Добър семеен адвокат.'),
('80808080-8080-8080-8080-808080808080', 'c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 5, 'Получих виза благодарение на него!'),
('80808080-8080-8080-8080-808080808080', 'c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 5, 'Отличен миграционен адвокат!');