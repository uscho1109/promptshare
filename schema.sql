-- prompts 테이블 생성
CREATE TABLE prompts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  body TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스 추가 (조회 성능 향상)
CREATE INDEX idx_prompts_category ON prompts(category);
CREATE INDEX idx_prompts_created_at ON prompts(created_at DESC);

-- 데이터 삽입 예시 (테스트용)
-- INSERT INTO prompts (title, description, body, category) VALUES 
-- ('ChatGPT 글쓰기 도우미', '더 나은 글을 쓰기 위한 페르소나 설정 프롬프트', '# Persona\nYou are an expert writer...\n# Prompt\nPlease help me rewrite...', 'Writing'),
-- ('DALL-E 3 이미지 프롬프트', '실사 같은 이미지 생성을 위한 프롬프트', 'Photorealistic image of...', 'Image');
