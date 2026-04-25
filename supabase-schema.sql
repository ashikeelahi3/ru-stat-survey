-- ============================================================================
-- Supabase Schema for RU Statistics Survey
-- Study on Financial Anxiety and Stress Among University Students
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- Table: responses
-- Stores all survey responses with student information and calculated scores
-- ============================================================================
CREATE TABLE IF NOT EXISTS responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Survey version (A or B - determines section order)
  version VARCHAR(1) NOT NULL CHECK (version IN ('A', 'B')),
  
  -- Student Information
  student_name VARCHAR(255) NOT NULL,
  student_address TEXT,
  student_age INTEGER NOT NULL CHECK (student_age >= 16 AND student_age <= 50),
  student_department VARCHAR(255) NOT NULL,
  student_session VARCHAR(50) NOT NULL,
  
  -- Demographics (Section 0)
  gender VARCHAR(50),
  residence_type VARCHAR(100),
  family_income VARCHAR(100),
  has_income_source VARCHAR(10),
  cgpa_range VARCHAR(50),
  family_size VARCHAR(50),
  father_education VARCHAR(100),
  mother_education VARCHAR(100),
  father_occupation VARCHAR(100),
  mother_occupation VARCHAR(100),
  
  -- Financial Anxiety Scores (Section 1) - Individual items 1-7 scale
  pfas_01 INTEGER CHECK (pfas_01 >= 1 AND pfas_01 <= 7),
  pfas_02 INTEGER CHECK (pfas_02 >= 1 AND pfas_02 <= 7),
  pfas_03 INTEGER CHECK (pfas_03 >= 1 AND pfas_03 <= 7),
  pfas_04 INTEGER CHECK (pfas_04 >= 1 AND pfas_04 <= 7),
  pfas_05 INTEGER CHECK (pfas_05 >= 1 AND pfas_05 <= 7),
  pfas_06 INTEGER CHECK (pfas_06 >= 1 AND pfas_06 <= 7),
  pfas_07 INTEGER CHECK (pfas_07 >= 1 AND pfas_07 <= 7),
  
  -- Perceived Stress Scores (Section 2) - Individual items 0-4 scale
  pss_01 INTEGER CHECK (pss_01 >= 0 AND pss_01 <= 4),
  pss_02 INTEGER CHECK (pss_02 >= 0 AND pss_02 <= 4),
  pss_03 INTEGER CHECK (pss_03 >= 0 AND pss_03 <= 4),
  pss_04 INTEGER CHECK (pss_04 >= 0 AND pss_04 <= 4),
  pss_05 INTEGER CHECK (pss_05 >= 0 AND pss_05 <= 4),
  pss_06 INTEGER CHECK (pss_06 >= 0 AND pss_06 <= 4),
  pss_07 INTEGER CHECK (pss_07 >= 0 AND pss_07 <= 4),
  pss_08 INTEGER CHECK (pss_08 >= 0 AND pss_08 <= 4),
  pss_09 INTEGER CHECK (pss_09 >= 0 AND pss_09 <= 4),
  pss_10 INTEGER CHECK (pss_10 >= 0 AND pss_10 <= 4),
  
  -- Calculated Total Scores
  pfas_total_score INTEGER CHECK (pfas_total_score >= 7 AND pfas_total_score <= 49),
  pss_total_score INTEGER CHECK (pss_total_score >= 0 AND pss_total_score <= 40),
  
  -- Attention Check Result
  attention_check_passed BOOLEAN,
  attention_check_value INTEGER,
  
  -- Metadata
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- Indexes for Performance
-- ============================================================================
CREATE INDEX idx_responses_version ON responses(version);
CREATE INDEX idx_responses_submitted_at ON responses(submitted_at DESC);
CREATE INDEX idx_responses_pfas_total_score ON responses(pfas_total_score);
CREATE INDEX idx_responses_pss_total_score ON responses(pss_total_score);
CREATE INDEX idx_responses_department ON responses(student_department);
CREATE INDEX idx_responses_attention_check ON responses(attention_check_passed);
CREATE INDEX idx_responses_gender ON responses(gender);
CREATE INDEX idx_responses_income ON responses(family_income);
CREATE INDEX idx_responses_residence ON responses(residence_type);

-- ============================================================================
-- Table: demographics_summary
-- Materialized view for quick demographic analysis
-- ============================================================================
CREATE MATERIALIZED VIEW IF NOT EXISTS demographics_summary AS
SELECT 
  gender,
  residence_type,
  family_income,
  has_income_source,
  cgpa_range,
  family_size,
  father_education,
  mother_education,
  father_occupation,
  mother_occupation,
  COUNT(*) as response_count,
  AVG(pfas_total_score) as avg_pfas_score,
  AVG(pss_total_score) as avg_pss_score
FROM responses
WHERE attention_check_passed = true
GROUP BY 
  gender,
  residence_type,
  family_income,
  has_income_source,
  cgpa_range,
  family_size,
  father_education,
  mother_education,
  father_occupation,
  mother_occupation;

-- Index for the materialized view
CREATE INDEX idx_demographics_summary_gender ON demographics_summary(gender);
CREATE INDEX idx_demographics_summary_income ON demographics_summary(family_income);

-- ============================================================================
-- Function: Refresh Demographics Summary
-- ============================================================================
CREATE OR REPLACE FUNCTION refresh_demographics_summary()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY demographics_summary;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- Function: Calculate Attention Check
-- Trigger to automatically calculate attention check result
-- ============================================================================
CREATE OR REPLACE FUNCTION calculate_attention_check()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if attention check question value equals 4
  NEW.attention_check_passed := NEW.attention_check_value = 4;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_calculate_attention_check
  BEFORE INSERT OR UPDATE ON responses
  FOR EACH ROW
  EXECUTE FUNCTION calculate_attention_check();

-- ============================================================================
-- Function: Validate Score Ranges
-- Ensures scores are within valid ranges
-- ============================================================================
CREATE OR REPLACE FUNCTION validate_scores()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.pfas_total_score IS NOT NULL AND (NEW.pfas_total_score < 7 OR NEW.pfas_total_score > 49) THEN
    RAISE EXCEPTION 'PFAS total score must be between 7 and 49';
  END IF;
  
  IF NEW.pss_total_score IS NOT NULL AND (NEW.pss_total_score < 0 OR NEW.pss_total_score > 40) THEN
    RAISE EXCEPTION 'PSS total score must be between 0 and 40';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_validate_scores
  BEFORE INSERT OR UPDATE ON responses
  FOR EACH ROW
  EXECUTE FUNCTION validate_scores();

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================

-- Enable RLS
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert (submit survey)
CREATE POLICY "Anyone can submit survey"
  ON responses
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Policy: Only authenticated users can view all responses (for admin)
CREATE POLICY "Authenticated users can view all responses"
  ON responses
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Public can view aggregated data only (no personal info)
CREATE POLICY "Public can view anonymized data"
  ON responses
  FOR SELECT
  TO public
  USING (false); -- Disable direct public access, use views instead

-- ============================================================================
-- View: Public Statistics (Anonymized)
-- ============================================================================
CREATE OR REPLACE VIEW public_statistics AS
SELECT 
  version,
  COUNT(*) as total_responses,
  AVG(pfas_total_score) as avg_pfas_score,
  STDDEV(pfas_total_score) as stddev_pfas_score,
  MIN(pfas_total_score) as min_pfas_score,
  MAX(pfas_total_score) as max_pfas_score,
  AVG(pss_total_score) as avg_pss_score,
  STDDEV(pss_total_score) as stddev_pss_score,
  MIN(pss_total_score) as min_pss_score,
  MAX(pss_total_score) as max_pss_score,
  COUNT(*) FILTER (WHERE attention_check_passed = true) as valid_responses,
  COUNT(*) FILTER (WHERE attention_check_passed = false) as failed_attention_check
FROM responses
GROUP BY version;

-- ============================================================================
-- View: Department Statistics
-- ============================================================================
CREATE OR REPLACE VIEW department_statistics AS
SELECT 
  student_department,
  COUNT(*) as total_responses,
  AVG(pfas_total_score) as avg_pfas_score,
  AVG(pss_total_score) as avg_pss_score,
  COUNT(*) FILTER (WHERE attention_check_passed = true) as valid_responses
FROM responses
GROUP BY student_department
ORDER BY total_responses DESC;

-- ============================================================================
-- View: Score Distribution
-- ============================================================================
CREATE OR REPLACE VIEW score_distribution AS
SELECT 
  CASE 
    WHEN pfas_total_score BETWEEN 7 AND 14 THEN '7-14 (Very Low)'
    WHEN pfas_total_score BETWEEN 15 AND 21 THEN '15-21 (Low)'
    WHEN pfas_total_score BETWEEN 22 AND 28 THEN '22-28 (Moderate)'
    WHEN pfas_total_score BETWEEN 29 AND 35 THEN '29-35 (High)'
    WHEN pfas_total_score BETWEEN 36 AND 49 THEN '36-49 (Very High)'
  END as pfas_category,
  CASE 
    WHEN pss_total_score BETWEEN 0 AND 13 THEN '0-13 (Low)'
    WHEN pss_total_score BETWEEN 14 AND 26 THEN '14-26 (Moderate)'
    WHEN pss_total_score BETWEEN 27 AND 40 THEN '27-40 (High)'
  END as pss_category,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY pfas_category, pss_category
ORDER BY pfas_category, pss_category;

-- ============================================================================
-- Sample Queries for Analysis
-- ============================================================================

-- Query 1: Get all valid responses with scores
-- SELECT * FROM responses WHERE attention_check_passed = true ORDER BY submitted_at DESC;

-- Query 2: Get average scores by gender
-- SELECT 
--   gender,
--   AVG(pfas_total_score) as avg_pfas,
--   AVG(pss_total_score) as avg_pss,
--   COUNT(*) as count
-- FROM responses
-- WHERE attention_check_passed = true
-- GROUP BY gender;

-- Query 3: Get correlation between income and anxiety
-- SELECT 
--   family_income,
--   AVG(pfas_total_score) as avg_financial_anxiety,
--   AVG(pss_total_score) as avg_stress,
--   COUNT(*) as count
-- FROM responses
-- WHERE attention_check_passed = true
-- GROUP BY family_income
-- ORDER BY avg_financial_anxiety DESC;

-- Query 4: Get responses by residence type
-- SELECT 
--   residence_type,
--   AVG(pfas_total_score) as avg_pfas,
--   AVG(pss_total_score) as avg_pss,
--   COUNT(*) as count
-- FROM responses
-- WHERE attention_check_passed = true
-- GROUP BY residence_type;

-- ============================================================================
-- Grant Permissions
-- ============================================================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Grant access to tables
GRANT SELECT ON public_statistics TO anon, authenticated;
GRANT SELECT ON department_statistics TO anon, authenticated;
GRANT SELECT ON score_distribution TO anon, authenticated;
GRANT ALL ON responses TO authenticated;
GRANT INSERT ON responses TO anon;

-- ============================================================================
-- Initial Data / Seed (Optional)
-- ============================================================================

-- You can add test data here if needed
-- INSERT INTO responses (version, student_name, student_age, student_department, student_session, 
--   gender, pfas_01, pfas_02, pfas_03, pfas_04, pfas_05, pfas_06, pfas_07, pfas_total_score,
--   pss_01, pss_02, pss_03, pss_04, pss_05, pss_06, pss_07, pss_08, pss_09, pss_10, pss_total_score)
-- VALUES ('A', 'Test Student', 22, 'Statistics', '2020-21', 'Male', 5, 4, 3, 5, 6, 4, 5, 32, 2, 3, 2, 1, 2, 3, 1, 2, 3, 2, 21);

-- ============================================================================
-- Maintenance
-- ============================================================================

-- Schedule automatic refresh of materialized view (requires pg_cron extension)
-- SELECT cron.schedule('refresh-demographics', '0 2 * * *', 'SELECT refresh_demographics_summary()');

-- ============================================================================
-- End of Schema
-- ============================================================================
