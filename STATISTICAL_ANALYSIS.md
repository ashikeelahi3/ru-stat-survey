# Statistical Analysis Plan
## Study on Question Order Bias in Financial Anxiety & Perceived Stress Survey
### Department of Statistics, Rajshahi University

---

## 1. Study Overview

| Property | Detail |
|---|---|
| **Study Title** | Study on Financial Anxiety and Stress Among University Students |
| **Research Aim** | Examine whether the **order** in which questions are presented affects participants' responses (Question Order Bias) |
| **Design** | Two-group randomized experimental design (A/B split) |
| **Setting** | Rajshahi University, Bangladesh |
| **Population** | University students |

---

## 2. Experimental Design

The survey randomly assigns each respondent to one of two versions:

```
Version A (Control)
  └── Demographics
  └── General Satisfaction (Target): PSS-10 (Perceived Stress)
  └── Priming Questions: PFAS (Financial Anxiety)

Version B (Treatment)
  └── Demographics
  └── Priming Questions: PFAS (Financial Anxiety)
  └── General Satisfaction (Target): PSS-10 (Perceived Stress)
```

> [!IMPORTANT]
> The **target outcome variable** is the **PSS-10 score** (Perceived Stress Scale).
> The **priming instrument** is the **PFAS score** (Personal Financial Anxiety Scale).
> The key hypothesis is: *Does answering financial anxiety questions BEFORE the PSS-10 inflate/deflate perceived stress scores?*

---

## 3. Instruments & Scales

### 3.1 Personal Financial Anxiety Scale (PFAS)
- **Source:** Archuleta, Dale & Spann (2013) — *Journal of Financial Counseling and Planning*
- **Items:** 7 questions (IDs: `pfas_01` to `pfas_07`)
- **Scale:** 1–7 (1 = Never, 7 = Always)
- **Score Range:** 7–49
- **Attention Check:** 1 embedded item (must select 4); used for data filtering

| PFAS Score Range | Interpretation |
|---|---|
| 7 – 14 | Very Low Financial Anxiety |
| 15 – 21 | Low Financial Anxiety |
| 22 – 28 | Moderate Financial Anxiety |
| 29 – 35 | High Financial Anxiety |
| 36 – 49 | Very High Financial Anxiety |

### 3.2 Perceived Stress Scale — 10 Items (PSS-10)
- **Source:** Cohen, Kamarck & Mermelstein (1983)
- **Items:** 10 questions (IDs: `pss_01` to `pss_10`)
- **Scale:** 0–4 (0 = Never, 4 = Very Often)
- **Reverse-scored items:** `pss_04`, `pss_05`, `pss_07`, `pss_08`
- **Scoring:** Sum all items after reversing; Score = Σ(raw forward items) + Σ(4 − reverse items)
- **Score Range:** 0–40

| PSS-10 Score Range | Interpretation |
|---|---|
| 0 – 13 | Low Stress |
| 14 – 26 | Moderate Stress |
| 27 – 40 | High Stress |

---

## 4. Variables

### 4.1 Independent Variable (IV / Grouping)
| Variable | Column | Values |
|---|---|---|
| Survey Version | `version` | `A` (Control) or `B` (Treatment) |

### 4.2 Dependent Variables (DV)
| Variable | Column | Type | Range |
|---|---|---|---|
| Perceived Stress Score | `pss_total_score` | Continuous (integer) | 0–40 |
| Financial Anxiety Score | `pfas_total_score` | Continuous (integer) | 7–49 |

### 4.3 Covariates / Demographic Variables
| Variable | Column | Type |
|---|---|---|
| Gender | `gender` | Categorical (Male / Female) |
| Residence type | `residence_type` | Categorical (4 categories) |
| Family income (monthly, BDT) | `family_income` | Ordinal (6 categories) |
| Has income source | `has_income_source` | Binary (Yes / No) |
| CGPA range | `cgpa_range` | Ordinal (5 categories) |
| Family size | `family_size` | Ordinal (4 categories) |
| Father's education | `father_education` | Ordinal (6 categories) |
| Mother's education | `mother_education` | Ordinal (6 categories) |
| Father's occupation | `father_occupation` | Categorical (9 categories) |
| Mother's occupation | `mother_occupation` | Categorical (8 categories) |
| Age | `student_age` | Continuous (16–50) |

---

## 5. Data Pre-processing

### 5.1 Exclusion Criteria
Before analysis, apply the following filters sequentially:

1. **Attention check filter:** Remove responses where `attention_check_passed = FALSE`
   (correct answer = 4 on the embedded PFAS attention check item)
2. **Completeness filter:** Remove responses with any `NULL` values in PFAS or PSS items
3. **Age range filter:** Keep only `student_age` between 16 and 50
4. **Duplicate filter:** Detect and remove suspiciously identical full response patterns

```sql
-- Example: Get clean analysis dataset
SELECT *
FROM responses
WHERE attention_check_passed = TRUE
  AND pfas_total_score IS NOT NULL
  AND pss_total_score IS NOT NULL;
```

### 5.2 PSS-10 Reverse Scoring
Reverse-scored items must be recoded **before** summing:

```
Reverse score = 4 − original_score
Applied to: pss_04, pss_05, pss_07, pss_08
```

PSS-10 Total = pss_01 + pss_02 + pss_03 + (4−pss_04) + (4−pss_05) + pss_06 + (4−pss_07) + (4−pss_08) + pss_09 + pss_10

---

## 6. Statistical Analysis Plan

### 6.1 Descriptive Statistics

Compute the following for each group (Version A and Version B) separately:

| Statistic | Applied to |
|---|---|
| n (sample size) | Both groups |
| Mean ± SD | `pfas_total_score`, `pss_total_score` |
| Median, IQR | `pfas_total_score`, `pss_total_score` |
| Min, Max | `pfas_total_score`, `pss_total_score` |
| Frequency (%) | All demographic variables |
| Score category distribution | PFAS bands, PSS bands |

---

### 6.2 PRIMARY TEST: Independent Samples t-test (or Mann–Whitney U)

> [!IMPORTANT]
> This is the **core test** for the question order bias hypothesis.

**Goal:** Compare PSS-10 mean scores between Version A and Version B.

**Hypotheses:**
- **H₀:** μ_PSS(A) = μ_PSS(B) — No order effect on perceived stress scores
- **H₁:** μ_PSS(A) ≠ μ_PSS(B) — Order affects perceived stress scores (two-tailed)
- **Directional H₁ (optional):** μ_PSS(B) > μ_PSS(A) — Priming with financial questions inflates stress scores

**Decision Tree:**

```
Check Normality (Shapiro-Wilk, n < 50 per group; or Kolmogorov-Smirnov, n ≥ 50)
│
├── Both groups NORMAL → Check Homogeneity of Variance (Levene's Test)
│     ├── Variances EQUAL → Independent Samples t-test (pooled variance)
│     └── Variances UNEQUAL → Welch's t-test (unequal variance)
│
└── At least one group NON-NORMAL → Mann–Whitney U Test (non-parametric)
```

**Independent Samples t-test formula:**

$$t = \frac{\bar{X}_A - \bar{X}_B}{\sqrt{S_p^2 \left(\frac{1}{n_A} + \frac{1}{n_B}\right)}}$$

where $S_p^2 = \frac{(n_A-1)S_A^2 + (n_B-1)S_B^2}{n_A + n_B - 2}$, $df = n_A + n_B - 2$

**Welch's t-test (if variances unequal):**

$$t = \frac{\bar{X}_A - \bar{X}_B}{\sqrt{\frac{S_A^2}{n_A} + \frac{S_B^2}{n_B}}}$$

**Mann–Whitney U (non-parametric alternative):**
- Compares the rank-sum distributions of PSS scores between groups
- Report: U statistic, p-value, effect size r = Z / √N

**Significance Level:** α = 0.05

**Effect Size (Cohen's d):**

$$d = \frac{\bar{X}_A - \bar{X}_B}{S_p}$$

| Cohen's d | Interpretation |
|---|---|
| 0.2 | Small effect |
| 0.5 | Medium effect |
| 0.8 | Large effect |

---

### 6.3 SECONDARY TEST: Independent Samples t-test on PFAS Scores

**Goal:** Verify that PFAS scores are **not significantly different** between groups (randomization check).

Since PFAS is answered by both groups (just at different positions), a significant difference would suggest:
- Randomization failure, OR
- Order effect on PFAS scores as well

**Hypotheses:**
- **H₀:** μ_PFAS(A) = μ_PFAS(B) — Groups are comparable on financial anxiety
- **H₁:** μ_PFAS(A) ≠ μ_PFAS(B) — Groups differ in financial anxiety (unexpected)

> [!NOTE]
> If this test is **non-significant**, it supports valid randomization and that any PSS difference is due to question order, not baseline group differences.

---

### 6.4 Normality Testing

Run before any parametric tests:

| Test | When to use | Interpretation |
|---|---|---|
| **Shapiro-Wilk** | n < 50 per group | p > 0.05 → Assume normality |
| **Kolmogorov-Smirnov** | n ≥ 50 per group | p > 0.05 → Assume normality |
| **Histogram / Q-Q plot** | Always | Visual check |
| **Skewness & Kurtosis** | Always | |Skewness| < 2, |Kurtosis| < 7 acceptable |

---

### 6.5 Homogeneity of Variance

**Levene's Test:**
- **H₀:** σ²_A = σ²_B
- **H₁:** σ²_A ≠ σ²_B
- If p > 0.05 → Use pooled t-test; if p ≤ 0.05 → Use Welch's t-test

---

### 6.6 ANCOVA — Controlling for Covariates

**Goal:** Test for order effect while controlling demographic confounders.

**Model:**

PSS_score = β₀ + β₁(Version) + β₂(PFAS_score) + β₃(Gender) + β₄(Income) + ε

- `Version` (A vs B) is the treatment predictor
- `PFAS_score` is included as a covariate
- Demographic variables are optional additional covariates
- **β₁** is the key coefficient — if significant, order effect exists after controlling for covariates

> [!TIP]
> ANCOVA increases statistical power by reducing within-group variance attributed to covariates.

---

### 6.7 Chi-Square Test of Independence (Demographic Balance Check)

**Goal:** Confirm randomization produced comparable groups on categorical demographics.

Run χ² tests comparing Version A vs Version B on:
- Gender distribution
- Residence type
- Family income category
- Has income source
- CGPA range

**Hypotheses (for each):**
- **H₀:** Distribution of [variable] is independent of survey version
- **H₁:** Distribution differs by version

If all χ² tests are non-significant → Randomization was successful.

**Fisher's Exact Test** should be used when expected cell frequencies < 5.

---

### 6.8 Correlation Analysis (PFAS ↔ PSS)

**Goal:** Understand the relationship between financial anxiety and perceived stress.

| Condition | Test |
|---|---|
| Both scores approximately normal | Pearson's r |
| Non-normal / Ordinal scores | Spearman's ρ |

**Hypotheses:**
- **H₀:** ρ = 0 (no correlation)
- **H₁:** ρ ≠ 0

Expected: Positive correlation (higher financial anxiety → higher perceived stress).

Report correlation for each version separately and for the combined sample.

---

### 6.9 Subgroup Analyses (Exploratory)

Run secondary t-tests / Mann–Whitney U within demographic subgroups:

| Subgroup | Rationale |
|---|---|
| Gender (Male vs Female) | Gender differences in stress response to priming |
| Residence (Hall vs Mess vs Family) | Living context may moderate financial priming |
| Income (Low vs Medium vs High) | Financial priming may be stronger for low-income students |
| Has income source (Yes vs No) | Financial experience moderates sensitivity |

> [!WARNING]
> Subgroup analyses are **exploratory** and should be reported with Bonferroni correction for multiple comparisons:
> α_corrected = α / number_of_tests

---

## 7. Summary of All Tests

| # | Test | Purpose | Variables | Parametric? |
|---|---|---|---|---|
| 1 | Shapiro-Wilk / K-S | Normality check | PSS, PFAS scores | — |
| 2 | Levene's Test | Equal variance check | PSS scores by group | — |
| 3 | **Independent t-test / Mann–Whitney U** | **PRIMARY: Order bias on PSS** | PSS vs Version | ✓ / ✗ |
| 4 | Independent t-test / Mann–Whitney U | Randomization check on PFAS | PFAS vs Version | ✓ / ✗ |
| 5 | Chi-Square / Fisher's Exact | Demographic balance check | Demographics vs Version | ✗ |
| 6 | Pearson's r / Spearman's ρ | PFAS–PSS relationship | PFAS, PSS scores | ✓ / ✗ |
| 7 | ANCOVA | Order bias controlling covariates | PSS, Version, Demographics | ✓ |
| 8 | Subgroup t-tests | Exploratory moderation | PSS vs Version (by group) | ✓ / ✗ |

---

## 8. Reporting Format

For each test, report:

```
Test: [Test name]
Groups: Version A (n = XX, M = XX.X, SD = XX.X) vs Version B (n = XX, M = XX.X, SD = XX.X)
Result: t(df) = X.XX, p = .XXX, d = X.XX  [or  U = XXXX, p = .XXX, r = X.XX]
Decision: Reject / Fail to reject H₀
Conclusion: [Plain-language interpretation]
```

**Example (hypothetical):**
```
Test: Independent Samples t-test (Welch's)
Groups: Version A (n = 45, M = 18.4, SD = 6.2) vs Version B (n = 47, M = 21.8, SD = 7.1)
Result: t(87.3) = 2.56, p = .012, d = 0.51
Decision: Reject H₀
Conclusion: Students who answered financial anxiety questions before the PSS-10
            (Version B) reported significantly higher perceived stress (M = 21.8)
            than those who answered it after (Version A; M = 18.4), indicating a
            moderate question order bias effect.
```

---

## 9. Software Recommendations

| Tool | Usage |
|---|---|
| **R** (`t.test()`, `wilcox.test()`, `chisq.test()`, `cor.test()`) | Full analysis pipeline |
| **SPSS** | Parametric tests, ANCOVA, descriptives |
| **Python** (`scipy.stats`, `pingouin`, `statsmodels`) | Scripted analysis |
| **Excel / Google Sheets** | Basic descriptive statistics only |

**R code snippet (primary test):**
```r
library(dplyr)
library(car)
library(effectsize)

# Load data (exported from Supabase)
data <- read.csv("responses.csv") %>%
  filter(attention_check_passed == TRUE)

# Normality check
shapiro.test(data$pss_total_score[data$version == "A"])
shapiro.test(data$pss_total_score[data$version == "B"])

# Levene's test for equal variances
leveneTest(pss_total_score ~ version, data = data)

# Primary test — parametric (use var.equal=TRUE if Levene p > .05)
t.test(pss_total_score ~ version, data = data, var.equal = FALSE)

# Effect size
cohens_d(pss_total_score ~ version, data = data)

# Non-parametric alternative
wilcox.test(pss_total_score ~ version, data = data, exact = FALSE)

# Correlation (PFAS vs PSS)
cor.test(data$pfas_total_score, data$pss_total_score, method = "pearson")

# Demographic balance check (example: gender)
chisq.test(table(data$version, data$gender))
```

---

## 10. Expected Outcomes & Interpretation

| Scenario | Finding | Interpretation |
|---|---|---|
| PSS(B) significantly > PSS(A) | Question order bias **confirmed** | Priming with PFAS inflates perceived stress scores in Version B |
| PSS(B) significantly < PSS(A) | Contrast effect | Financial questions reduce stress self-report (contrast effect) |
| PSS(A) ≈ PSS(B), p > .05 | No question order bias | Survey order does not affect PSS-10 responses — robust instrument |
| PFAS(A) ≠ PFAS(B), p < .05 | Randomization issue | Group differences exist; results should be interpreted cautiously |

---

## 11. References

1. Archuleta, K. L., Dale, A., & Spann, S. M. (2013). College students and financial distress: Exploring debt, financial satisfaction, and financial anxiety. *Journal of Financial Counseling and Planning, 24*(2), 50–62.

2. Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. *Journal of Health and Social Behavior, 24*(4), 385–396.

3. Tourangeau, R., & Rasinski, K. A. (1988). Cognitive processes underlying context effects in attitude measurement. *Psychological Bulletin, 103*(3), 299–314.

4. Schuman, H., & Presser, S. (1981). *Questions and Answers in Attitude Surveys.* Academic Press.

5. Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences* (2nd ed.). Lawrence Erlbaum Associates.

---

*Document prepared for: Study on Financial Anxiety and Stress Among University Students, Department of Statistics, Rajshahi University.*
