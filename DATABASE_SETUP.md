# Supabase Database Setup

This document explains how to set up and use the Supabase database for the RU Statistics Survey application.

## Quick Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

### 2. Run the Schema
1. Open the Supabase SQL Editor
2. Copy the contents of `supabase-schema.sql`
3. Execute the SQL script

### 3. Configure Environment Variables
Add to your `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Enable the API
In `app/api/submit/route.ts`, uncomment the database submission code:
```typescript
try {
  await submitResponse({ 
    version, 
    student_name: studentInfo.Name,
    student_address: studentInfo["Permanent Address"],
    student_age: parseInt(studentInfo.Age),
    student_department: studentInfo.Department,
    student_session: studentInfo.Session,
    answers, 
    pfas_score: pfasScore, 
    pss_score: pssScore 
  });
} catch (error) {
  console.error('Database error:', error);
}
```

## Database Schema

### Main Table: `responses`

Stores all survey responses with separate columns for each question:

#### Student Information
| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key |
| `version` | VARCHAR(1) | Survey version (A or B) |
| `student_name` | VARCHAR(255) | Student's name |
| `student_address` | TEXT | Permanent address (optional) |
| `student_age` | INTEGER | Age (16-50) |
| `student_department` | VARCHAR(255) | Department name |
| `student_session` | VARCHAR(50) | Academic session |

#### Demographics (Section 0)
| Column | Type | Description |
|--------|------|-------------|
| `gender` | VARCHAR(50) | Male/Female |
| `residence_type` | VARCHAR(100) | University Hall/Mess/Family home/Other |
| `family_income` | VARCHAR(100) | Monthly family income range |
| `has_income_source` | VARCHAR(10) | Yes/No |
| `cgpa_range` | VARCHAR(50) | CGPA range |
| `family_size` | VARCHAR(50) | Number of family members |
| `father_education` | VARCHAR(100) | Father's education level |
| `mother_education` | VARCHAR(100) | Mother's education level |
| `father_occupation` | VARCHAR(100) | Father's occupation |
| `mother_occupation` | VARCHAR(100) | Mother's occupation |

#### Financial Anxiety Items (Section 1)
| Column | Type | Range | Description |
|--------|------|-------|-------------|
| `pfas_01` to `pfas_07` | INTEGER | 1-7 | Individual PFAS items |
| `pfas_total_score` | INTEGER | 7-49 | Total Financial Anxiety score |

#### Perceived Stress Items (Section 2)
| Column | Type | Range | Description |
|--------|------|-------|-------------|
| `pss_01` to `pss_10` | INTEGER | 0-4 | Individual PSS items |
| `pss_total_score` | INTEGER | 0-40 | Total Perceived Stress score |

#### Attention Check & Metadata
| Column | Type | Description |
|--------|------|-------------|
| `attention_check_passed` | BOOLEAN | Whether attention check passed |
| `attention_check_value` | INTEGER | Value selected for attention check |
| `submitted_at` | TIMESTAMP | Submission timestamp |

### Answer Format (JSONB)

## Views and Statistics

### 1. Public Statistics
```sql
SELECT * FROM public_statistics;
```
Returns aggregated statistics by version (no personal data).

### 2. Department Statistics
```sql
SELECT * FROM department_statistics;
```
Shows average scores grouped by department.

### 3. Score Distribution
```sql
SELECT * FROM score_distribution;
```
Shows distribution of scores across categories.

## Useful Queries

### Get all valid responses
```sql
SELECT * FROM responses 
WHERE attention_check_passed = true 
ORDER BY submitted_at DESC;
```

### Average scores by gender
```sql
SELECT 
  gender,
  AVG(pfas_total_score) as avg_financial_anxiety,
  AVG(pss_total_score) as avg_stress,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY gender;
```

### Correlation between income and anxiety
```sql
SELECT 
  family_income,
  AVG(pfas_total_score) as avg_financial_anxiety,
  AVG(pss_total_score) as avg_stress,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY family_income
ORDER BY avg_financial_anxiety DESC;
```

### Scores by residence type
```sql
SELECT 
  residence_type,
  AVG(pfas_total_score) as avg_pfas,
  AVG(pss_total_score) as avg_pss,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY residence_type;
```

### CGPA vs Stress correlation
```sql
SELECT 
  cgpa_range,
  AVG(pfas_total_score) as avg_financial_anxiety,
  AVG(pss_total_score) as avg_stress,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY cgpa_range
ORDER BY avg_stress DESC;
```

### Income source impact
```sql
SELECT 
  has_income_source,
  AVG(pfas_total_score) as avg_financial_anxiety,
  AVG(pss_total_score) as avg_stress,
  COUNT(*) as count
FROM responses
WHERE attention_check_passed = true
GROUP BY has_income_source;
```

### Item-level analysis (e.g., most problematic PFAS item)
```sql
SELECT 
  AVG(pfas_01) as avg_item_1,
  AVG(pfas_02) as avg_item_2,
  AVG(pfas_03) as avg_item_3,
  AVG(pfas_04) as avg_item_4,
  AVG(pfas_05) as avg_item_5,
  AVG(pfas_06) as avg_item_6,
  AVG(pfas_07) as avg_item_7
FROM responses
WHERE attention_check_passed = true;
```

## Security Features

### Row Level Security (RLS)
- **Public**: Can insert (submit surveys) but cannot view individual responses
- **Authenticated**: Can view all responses (admin access)
- **Views**: Public can access aggregated statistics only

### Data Validation
- Automatic attention check calculation via trigger
- Score range validation (PFAS: 7-49, PSS: 0-40)
- Age validation (16-50)
- Version validation (A or B only)

## Automatic Features

### Triggers
1. **calculate_attention_check**: Automatically checks if answer to question "1-AC" equals 4
2. **validate_scores**: Ensures PFAS and PSS scores are within valid ranges

### Indexes
- Optimized for common queries (version, department, scores, dates)
- GIN index on JSONB for fast answer queries

## Data Export

### Export to CSV
```sql
COPY (
  SELECT 
    id,
    version,
    student_department,
    student_age,
    pfas_total_score,
    pss_total_score,
    attention_check_passed,
    submitted_at
  FROM responses
  WHERE attention_check_passed = true
) TO '/path/to/export.csv' WITH CSV HEADER;
```

### Export with Demographics
```sql
COPY (
  SELECT 
    version,
    student_department,
    student_age,
    gender,
    residence_type,
    family_income,
    has_income_source,
    cgpa_range,
    pfas_01, pfas_02, pfas_03, pfas_04, pfas_05, pfas_06, pfas_07,
    pfas_total_score,
    pss_01, pss_02, pss_03, pss_04, pss_05, pss_06, pss_07, pss_08, pss_09, pss_10,
    pss_total_score,
    submitted_at
  FROM responses
  WHERE attention_check_passed = true
) TO '/path/to/detailed_export.csv' WITH CSV HEADER;
```

## Maintenance

### Refresh Materialized View
```sql
SELECT refresh_demographics_summary();
```

### Clean Test Data
```sql
DELETE FROM responses WHERE student_name LIKE 'Test%';
```

### Check Data Quality
```sql
SELECT 
  COUNT(*) as total,
  COUNT(*) FILTER (WHERE attention_check_passed = true) as valid,
  COUNT(*) FILTER (WHERE attention_check_passed = false) as failed,
  ROUND(100.0 * COUNT(*) FILTER (WHERE attention_check_passed = true) / COUNT(*), 2) as pass_rate
FROM responses;
```

## Troubleshooting

### Issue: Cannot insert responses
**Solution**: Check RLS policies and ensure anon key has INSERT permission

### Issue: Scores out of range
**Solution**: Check the scoring functions in `lib/scoring/` directory

### Issue: Slow queries
**Solution**: Ensure indexes are created and materialized view is refreshed

## Next Steps

1. Set up automated backups in Supabase dashboard
2. Configure email notifications for new submissions (optional)
3. Create admin dashboard to view responses
4. Set up data export automation
5. Configure monitoring and alerts

## Support

For issues or questions:
- Check Supabase documentation: https://supabase.com/docs
- Review the schema file: `supabase-schema.sql`
- Check application logs for errors
