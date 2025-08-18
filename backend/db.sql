CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  xp INT DEFAULT 0,
  level INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS problems(
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL UNIQUE,
  slug VARCHAR(140) NOT NULL UNIQUE,
  difficulty VARCHAR(10) NOT NULL CHECK (difficulty IN ('Easy','Medium','Hard','Insane')),
  type VARCHAR(20) NOT NULL CHECK(type IN('cp','puzzle','real world')),
  statement TEXT NOT NULL,
  input_format TEXT,
  output_format TEXT,
  constraints TEXT,
  sample_input TEXT,
  sample_output TEXT,
  time_limit_ms INT DEFAULT 2000,
  memory_limit_kb INT DEFAULT 262144,
  tags Text[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT Now() 
);

CREATE INDEX IF NOT EXISTS idx_problems_difficulty ON problems (difficulty);

CREATE TABLE IF NOT EXISTS submissions(
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFRENCES users(id) ON DELETE CASCADE,
  problem_id INT NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
  language VARCHAR(20) NOT NULL,
  source_code TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending..',
  time_ms INT,
  memory_kb INT,
  created_at TIMESTAMP DEFAULT NOW() 
);

CREATE INDEX IF NOT EXISTS idx_submissions_user ON submissions (user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_problem ON submissions (problem_id);
CREATE INDex IF NOT EXISTS idx_submissions_status ON submissions (status);