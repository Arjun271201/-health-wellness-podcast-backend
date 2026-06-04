-- ============================================
-- Health & Wellness Podcast - Database Schema
-- Task 2: Admin Panel
-- ============================================

CREATE DATABASE IF NOT EXISTS hw_podcast_db;
USE hw_podcast_db;

-- Podcasts Table
CREATE TABLE IF NOT EXISTS podcasts (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255)    NOT NULL,
    description TEXT            NOT NULL,
    thumbnail   VARCHAR(500)    DEFAULT NULL,
    file_url    VARCHAR(500)    DEFAULT NULL,
    category    VARCHAR(100)    DEFAULT 'General',
    date_added  DATE            NOT NULL DEFAULT (CURRENT_DATE),
    created_at  TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample Records
INSERT INTO podcasts (title, description, thumbnail, file_url, category, date_added) VALUES
('The Mindful Living Show',       'Explore mindfulness practices, meditation techniques and how to bring calm and clarity into your everyday life.',          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=280&fit=crop', 'https://example.com/podcast1.mp3', 'Mindfulness',    '2024-09-12'),
('Nutrition Unlocked',            'From superfoods to balanced diets, our nutrition experts break down the science of eating well.',                           'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=280&fit=crop', 'https://example.com/podcast2.mp3', 'Nutrition',      '2024-09-06'),
('Move & Thrive',                 'Discover workout routines, fitness tips and how movement can transform your mental and physical wellbeing.',                 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=280&fit=crop', 'https://example.com/podcast3.mp3', 'Fitness',        '2024-09-02'),
('Sleep Science Podcast',         'Uncover the secrets of quality sleep, tackle insomnia and learn evidence-based strategies for waking up refreshed.',        'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=280&fit=crop', 'https://example.com/podcast4.mp3', 'Sleep',          '2024-08-28'),
('Gut Health Diaries',            'Join experts as they explore the gut-brain connection, probiotics and foods that fuel a healthy microbiome.',               'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=280&fit=crop', 'https://example.com/podcast5.mp3', 'Gut Health',     '2024-08-20'),
('Mental Wellness Weekly',        'A safe space to discuss anxiety, stress management, therapy insights and daily habits for mental health.',                  'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=280&fit=crop', 'https://example.com/podcast6.mp3', 'Mental Health',  '2024-08-12'),
('Yoga & Breathwork',             'From beginner flows to advanced pranayama, explore how yoga and conscious breathing reduce stress.',                        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=280&fit=crop', 'https://example.com/podcast7.mp3', 'Yoga',           '2024-08-05'),
('Holistic Health Hub',           'Bridging ancient healing wisdom with modern medicine — acupuncture, ayurveda and integrative health.',                      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=280&fit=crop', 'https://example.com/podcast8.mp3', 'Holistic',       '2024-07-29'),
('Women''s Wellness Talks',       'Conversations about hormonal health, reproductive wellness, postpartum care and thriving at every stage.',                  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=280&fit=crop', 'https://example.com/podcast9.mp3', 'Women''s Health','2024-07-17'),
('Longevity Lab',                 'Scientists discuss cutting-edge research on aging, cellular health and lifestyle choices that extend healthy lifespan.',     'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400&h=280&fit=crop', 'https://example.com/podcast10.mp3','Longevity',     '2024-07-10'),
('Stress-Free Living',            'Practical tools for managing modern stress — journaling, gratitude practices, digital detox and boundary-setting.',         'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=400&h=280&fit=crop', 'https://example.com/podcast11.mp3','Stress Relief', '2024-07-02'),
('Kids & Family Wellness',        'Building healthy habits for the whole family — children nutrition, active play, screen time and emotional resilience.',     'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400&h=280&fit=crop', 'https://example.com/podcast12.mp3','Family',        '2024-06-25');
