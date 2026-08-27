# Advanced Statistical Analysis Plan
## The Priming Effect in Surveys: Detecting Question-Order Bias
### Department of Statistics, Rajshahi University
#### (4th Year Level — Comprehensive Deep Analysis)

---

> [!NOTE]
> This document extends the basic analysis plan with graduate-level methods.
> Tests are organized in the order they should be conducted.

---

## Table of Contents

1. [Study Objectives & Hypotheses](#1-study-objectives--hypotheses)
2. [Phase 0 — Data Quality & Pre-processing](#2-phase-0--data-quality--pre-processing)
3. [Phase 1 — Scale Reliability & Validity](#3-phase-1--scale-reliability--validity)
4. [Phase 2 — Assumption Checking](#4-phase-2--assumption-checking)
5. [Phase 3 — Primary Tests (Order Bias)](#5-phase-3--primary-tests-order-bias)
6. [Phase 4 — Power Analysis](#6-phase-4--power-analysis)
7. [Phase 5 — Multivariate Tests](#7-phase-5--multivariate-tests)
8. [Phase 6 — Regression-Based Analysis](#8-phase-6--regression-based-analysis)
9. [Phase 7 — Mediation & Moderation](#9-phase-7--mediation--moderation)
10. [Phase 8 — Advanced / Robust Methods](#10-phase-8--advanced--robust-methods)
11. [Phase 9 — Non-parametric Suite](#11-phase-9--non-parametric-suite)
12. [Phase 10 — Bayesian Analysis](#12-phase-10--bayesian-analysis)
13. [Phase 11 — Multiple Comparison Corrections](#13-phase-11--multiple-comparison-corrections)
14. [Phase 12 — Sensitivity Analysis](#14-phase-12--sensitivity-analysis)
15. [Complete R Code Pipeline](#15-complete-r-code-pipeline)
16. [Master Test Summary Table](#16-master-test-summary-table)
17. [APA Reporting Templates](#17-apa-reporting-templates)
18. [References](#18-references)

---

## 1. Study Objectives & Hypotheses

**Primary Objective:** To detect and statistically quantify the magnitude of question-order bias (the priming effect) in a survey environment.

**Secondary Objective:** To evaluate the robustness of continuous psychometric scales (target variable: PSS-10) against context effects introduced by a preceding negative prime (primer variable: PFAS).

**Research Hypotheses:**
- **Null Hypothesis ($H_0$):** $\mu_A = \mu_B$ (No significant difference in mean target scores between unprimed and primed versions; i.e., no question-order bias).
- **Alternative Hypothesis ($H_1$):** $\mu_A \neq \mu_B$ (Significant difference in mean target scores due to the priming effect).

**Sample Size Target:** Based on a priori power analysis for an independent t-test (detailed in `SAMPLE_SIZE.md`), the target N is **150 students** (75 per group).

### Experimental Design
| Item | Detail |
|---|---|
| Design | Between-subjects randomized A/B experiment |
| IV | Survey Version (`A` = Control, `B` = Treatment) |
| Target DV | PSS-10 total score (0–40) |
| Primer Variable | PFAS total score (7–49) |
| Priming logic | Version B receives the negative primer **before** the target; Version A receives it **after** |

```
Version A (Control): Demographics -> Target Scale (PSS-10) -> Primer Scale (PFAS)
Version B (Treatment): Demographics -> Primer Scale (PFAS) -> Target Scale (PSS-10)
```

## 2. Phase 0 — Data Quality & Pre-processing

### 2.1 Flowchart — Participant Inclusion

```
Total collected responses
        │
        ├─► Remove: attention_check_passed = FALSE  (failed AC)
        ├─► Remove: any NULL in pfas_01–07 or pss_01–10
        ├─► Remove: age outside [16, 50]
        ├─► Remove: straight-lining (all items same value)
        ├─► Remove: impossibly fast completion time (if tracked)
        └─► Final clean sample (N_A + N_B)
```

### 2.2 Missing Data Analysis

**Step 1 — Pattern check:**
```r
library(naniar)
vis_miss(data)          # visual missingness map
miss_var_summary(data)  # % missing per variable
```

**Step 2 — Little's MCAR Test (Missing Completely At Random):**

- **H₀:** Data are MCAR
- **H₁:** Missingness is not random (MAR or MNAR)
- If p > 0.05 → MCAR assumed → listwise deletion acceptable
- If p < 0.05 → Use Multiple Imputation (MI) or Full Information Maximum Likelihood (FIML)

```r
library(misty)
na.test(data)  # Little's MCAR test
```

**Step 3 — If imputation needed (MAR data):**

Use **Multiple Imputation by Chained Equations (MICE)** with m = 20 datasets.

```r
library(mice)
imputed <- mice(data, m = 20, method = "pmm", seed = 42)
```

### 2.3 Outlier Detection

#### Univariate Outliers (per score variable)

| Method | Rule | Action |
|---|---|---|
| Z-score | \|Z\| > 3.29 (p < .001 two-tailed) | Flag and inspect |
| IQR Fence | < Q1 − 3×IQR or > Q3 + 3×IQR (extreme) | Flag as extreme |
| Box plot | Tukey's fences | Visualize |

#### Multivariate Outliers

**Mahalanobis Distance** on (pfas_total_score, pss_total_score):

$$D^2 = (\mathbf{x} - \bar{\mathbf{x}})^T \mathbf{S}^{-1} (\mathbf{x} - \bar{\mathbf{x}})$$

- Compare D² against χ²(df=2, α=0.001) → critical value = 13.82
- Observations with D² > 13.82 are multivariate outliers

```r
# Mahalanobis distance
maha <- mahalanobis(data[,c("pfas_total_score","pss_total_score")],
                    colMeans(data[,c("pfas_total_score","pss_total_score")]),
                    cov(data[,c("pfas_total_score","pss_total_score")]))
data$outlier <- maha > qchisq(0.999, df=2)
```

> [!WARNING]
> Run all primary analyses **with** and **without** outliers and report both. If results change substantially, discuss outlier influence in limitations.

### 2.4 Straight-Lining Detection

Identify respondents who selected the same value for all PFAS or all PSS items (careless responding):

```r
# Flag straight-liners
pfas_cols <- paste0("pfas_0", 1:7)
data$pfas_straightline <- apply(data[,pfas_cols], 1, function(x) length(unique(x)) == 1)

pss_cols <- paste0("pss_0", c("1","2","3","4","5","6","7","8","9","10"))
data$pss_straightline <- apply(data[,pss_cols], 1, function(x) length(unique(x)) == 1)
```

---

## 3. Phase 1 — Scale Reliability & Validity

### 3.1 Cronbach's Alpha (Internal Consistency)

Measures how consistently items within a scale measure the same construct.

**Formula:**
$$\alpha = \frac{k}{k-1} \left(1 - \frac{\sum_{i=1}^{k} \sigma_{Y_i}^2}{\sigma_X^2}\right)$$

where k = number of items, σ²_Yi = variance of item i, σ²_X = variance of total score.

| Cronbach's α | Interpretation |
|---|---|
| ≥ 0.90 | Excellent |
| 0.80 – 0.89 | Good |
| 0.70 – 0.79 | Acceptable |
| 0.60 – 0.69 | Questionable |
| < 0.60 | Poor |

**Run separately for:**
- PFAS (7 items, IDs 01–07, excluding attention check)
- PSS-10 (10 items, after reverse-scoring 04, 05, 07, 08)
- **Also run by version** (A and B) to check measurement invariance

```r
library(psych)
# PFAS alpha
pfas_items <- data[, paste0("pfas_0", 1:7)]
psych::alpha(pfas_items)

# PSS-10 alpha (reverse-score first)
pss_items <- data[, paste0("pss_0", c("1","2","3","4","5","6","7","8","9","10"))]
pss_items[,c("pss_04","pss_05","pss_07","pss_08")] <- 
  4 - pss_items[,c("pss_04","pss_05","pss_07","pss_08")]
psych::alpha(pss_items)
```

### 3.2 Item Analysis

For each scale, report:
- **Item-total correlation** (corrected): should be ≥ 0.30
- **Alpha if item deleted**: if deleting an item raises α substantially, consider removing it
- **Item mean and SD**: items with very low variance contribute little

```r
# Detailed item analysis
psych::alpha(pfas_items, check.keys = TRUE)$item.stats
```

### 3.3 Split-Half Reliability (Spearman-Brown)

Divide items into two halves, correlate, and correct using Spearman-Brown formula:

$$r_{SB} = \frac{2r_{hh}}{1 + r_{hh}}$$

where r_hh is the correlation between the two halves.

```r
library(psych)
splitHalf(pfas_items)
splitHalf(pss_items)
```

### 3.4 McDonald's Omega (ω) — Superior to Alpha

Omega accounts for multi-dimensionality and is preferred over alpha when items may not be perfectly unidimensional.

$$\omega = \frac{(\sum \lambda_i)^2}{(\sum \lambda_i)^2 + \sum \delta_i}$$

```r
psych::omega(pfas_items)  # Reports omega_h and omega_total
psych::omega(pss_items)
```

### 3.5 Confirmatory Factor Analysis (CFA) — Scale Validity

Verify that items load onto their expected factor (structural validity).

**PFAS Model:** 1-factor solution (7 items → 1 latent factor: Financial Anxiety)

**PSS-10 Model:** 2-factor solution (established in literature):
- Factor 1 (Perceived helplessness): items 01, 02, 03, 06, 09, 10
- Factor 2 (Perceived self-efficacy, reversed): items 04, 05, 07, 08

**Fit Indices to report:**

| Index | Acceptable Fit |
|---|---|
| CFI (Comparative Fit Index) | ≥ 0.95 |
| RMSEA | ≤ 0.08 (≤ 0.06 good) |
| SRMR | ≤ 0.08 |
| TLI | ≥ 0.95 |
| χ²/df | ≤ 3.0 |

```r
library(lavaan)

# PSS-10 two-factor CFA
pss_model <- '
  helplessness =~ pss_01 + pss_02 + pss_03 + pss_06 + pss_09 + pss_10
  selfefficacy =~ pss_04r + pss_05r + pss_07r + pss_08r
'
fit <- cfa(pss_model, data = data_reversed)
summary(fit, fit.measures = TRUE, standardized = TRUE)
```

### 3.6 Measurement Invariance Across Versions (A vs B)

Tests whether the scales measure the same construct identically in both groups.

Run in sequence:
1. **Configural invariance** — Same factor structure in both groups
2. **Metric invariance** — Factor loadings equal across groups
3. **Scalar invariance** — Item intercepts equal across groups

```r
library(lavaan)
# Configural
fit_config <- cfa(pss_model, data = data, group = "version")
# Metric
fit_metric <- cfa(pss_model, data = data, group = "version", group.equal = "loadings")
# Scalar
fit_scalar <- cfa(pss_model, data = data, group = "version", 
                  group.equal = c("loadings", "intercepts"))

# Compare models
lavTestScore(fit_metric, fit_scalar)
anova(fit_metric, fit_scalar)
```

> [!IMPORTANT]
> Scalar invariance is required before comparing mean PSS-10 scores across versions (A vs B). If scalar invariance fails, comparisons are questionable.

---

## 4. Phase 2 — Assumption Checking

### 4.1 Normality Tests (Comprehensive)

| Test | Sensitivity | Use When |
|---|---|---|
| **Shapiro-Wilk** | High | n < 50 per group |
| **Kolmogorov-Smirnov (Lilliefors)** | Moderate | n ≥ 50 |
| **Anderson-Darling** | High, especially at tails | General |
| **D'Agostino-Pearson** | Based on skew+kurtosis | General |
| **Jarque-Bera** | Asymptotically valid | Large n |

```r
library(nortest)
# Lilliefors (KS with estimated parameters)
lillie.test(data$pss_total_score[data$version=="A"])
# Anderson-Darling
ad.test(data$pss_total_score[data$version=="A"])
# Shapiro-Wilk
shapiro.test(data$pss_total_score[data$version=="A"])
```

**Visual checks (always include):**
- Histogram with normal curve overlay
- Q-Q plot (quantile-quantile)
- Boxplot (symmetry check)

**Skewness and Kurtosis:**

$$\text{Skewness} = \frac{\frac{1}{n}\sum(x_i - \bar{x})^3}{s^3}, \quad \text{Kurtosis} = \frac{\frac{1}{n}\sum(x_i - \bar{x})^4}{s^4} - 3$$

Acceptable ranges: |Skewness| < 2, |Kurtosis| < 7 (George & Mallery, 2010)

### 4.2 Homogeneity of Variance

| Test | Notes |
|---|---|
| **Levene's Test** (default) | Robust to non-normality; based on absolute deviations |
| **Bartlett's Test** | Sensitive to non-normality; use only if normality confirmed |
| **Brown-Forsythe Test** | Uses median instead of mean; more robust |

```r
car::leveneTest(pss_total_score ~ version, data = data)
bartlett.test(pss_total_score ~ version, data = data)
```

### 4.3 Multicollinearity (for regression models)

Check before running ANCOVA or multiple regression:

- **Variance Inflation Factor (VIF):** VIF > 10 → severe multicollinearity
- **Tolerance:** Tolerance < 0.10 → concern
- **Condition Index:** > 30 → concern

```r
library(car)
model <- lm(pss_total_score ~ version + pfas_total_score + gender + family_income, data = data)
vif(model)
```

### 4.4 Independence of Errors

Since this is a cross-sectional survey with independent participants, autocorrelation is not expected. However, verify there are no classroom/batch effects using:

**Intraclass Correlation Coefficient (ICC)** if students were surveyed in groups (same class/department = potential clustering).

```r
library(lme4)
library(performance)
# Null model with department as random effect
null_model <- lmer(pss_total_score ~ (1|student_department), data = data)
icc(null_model)
# If ICC > 0.05, use multilevel modeling
```

---

## 5. Phase 3 — Primary Tests (Order Bias)

### 5.1 Main Comparison: PSS-10 Score by Version

*[See original document — t-test / Welch's / Mann-Whitney U decision tree]*

### 5.2 Glass's Δ (Alternative Effect Size)

When variances are unequal between groups, **Glass's Delta** is preferred over Cohen's d because it uses only the control group SD:

$$\Delta = \frac{\bar{X}_B - \bar{X}_A}{SD_A}$$

```r
library(effectsize)
glass_delta(pss_total_score ~ version, data = data)
```

### 5.3 Hedges' g (Small-Sample Correction)

For small samples (n < 20 per group), Cohen's d overestimates effect size. Use Hedges' g:

$$g = d \times \left(1 - \frac{3}{4(n_A + n_B) - 9}\right)$$

```r
hedges_g(pss_total_score ~ version, data = data)
```

### 5.4 Confidence Intervals for the Effect

Always report 95% CI around:
- The mean difference: CI(X̄_A − X̄_B)
- Cohen's d
- Correlation coefficient r (using Fisher's Z transformation)

```r
# CI for mean difference
t_result <- t.test(pss_total_score ~ version, data = data)
t_result$conf.int

# CI for Cohen's d
cohens_d(pss_total_score ~ version, data = data, ci = 0.95)
```

---

## 6. Phase 4 — Power Analysis

### 6.1 A Priori Power Analysis (Required Minimum Sample Size)

Determine the required N **before** data collection:

$$1 - \beta = P(\text{reject } H_0 | H_1 \text{ true})$$

**Parameters:**
- α = 0.05 (Type I error rate)
- Power = 0.80 (conventional; 0.90 preferred for academic work)
- Effect size = 0.5 (medium, Cohen 1988) — or use pilot data

```r
library(pwr)
pwr.t.test(d = 0.5, sig.level = 0.05, power = 0.80, type = "two.sample")
# Output: required n per group
```

| Expected Effect (d) | N per group needed (80% power) |
|---|---|
| Small (d = 0.2) | 197 |
| Medium (d = 0.5) | 64 |
| Large (d = 0.8) | 26 |

### 6.2 Post-hoc Power Analysis

After data collection, compute achieved power with the observed effect size and actual N:

```r
# With observed d and actual sample sizes
pwr.t.test(d = observed_d, n = n_per_group, sig.level = 0.05, type = "two.sample")
```

> [!WARNING]
> If post-hoc power < 0.80 and H₀ is not rejected, the study may be underpowered. Report this as a limitation.

---

## 7. Phase 5 — Multivariate Tests

### 7.1 MANOVA — Testing Both Outcomes Simultaneously

**Goal:** Test whether the combination of PSS-10 AND PFAS scores differs between Version A and B.

This controls the family-wise error rate better than running two separate t-tests.

**Hypotheses:**
- **H₀:** μ_vector(A) = μ_vector(B) — No multivariate mean difference
- **H₁:** At least one mean vector differs

**MANOVA assumptions:**
1. Multivariate normality (test with Mardia's test or Henze-Zirkler)
2. Homogeneity of covariance matrices (Box's M test)
3. No severe multivariate outliers (Mahalanobis D²)

**MANOVA Statistics (report all four):**

| Statistic | Preferred When |
|---|---|
| **Wilks' Λ** | Most common; appropriate for balanced designs |
| **Pillai's Trace** | Most robust to violations; preferred if assumptions violated |
| **Hotelling's Trace** | Best when groups differ on all DVs |
| **Roy's Largest Root** | Most powerful when one DV drives differences |

```r
# Multivariate normality
library(MVN)
mvn(data[,c("pss_total_score","pfas_total_score")], mvnTest = "hz")  # Henze-Zirkler

# Box's M test
library(biotools)
boxM(data[,c("pss_total_score","pfas_total_score")], data$version)

# MANOVA
manova_result <- manova(cbind(pss_total_score, pfas_total_score) ~ version, data = data)
summary(manova_result, test = "Wilks")
summary(manova_result, test = "Pillai")

# Follow-up univariate ANOVAs (if MANOVA significant)
summary.aov(manova_result)
```

**Effect size for MANOVA:**
- **Partial η² (Eta-squared):** η² = SS_effect / (SS_effect + SS_error)
- **Wilks' Λ to η²:** η² = 1 − Λ^(1/s) where s = min(p, df_effect)

### 7.2 Discriminant Function Analysis (DFA)

If MANOVA is significant, use DFA to identify **which linear combination** of PSS + PFAS best discriminates between Version A and B.

```r
library(MASS)
dfa <- lda(version ~ pss_total_score + pfas_total_score, data = data)
plot(dfa)
```

---

## 8. Phase 6 — Regression-Based Analysis

### 8.1 Simple Linear Regression (PFAS → PSS)

**Model:** PSS = β₀ + β₁(PFAS) + ε

Tests the baseline hypothesis that financial anxiety predicts perceived stress.

```r
lm_simple <- lm(pss_total_score ~ pfas_total_score, data = data)
summary(lm_simple)

# Report: β, SE, t, p, R², F-statistic
```

### 8.2 Hierarchical Multiple Regression (Block Entry)

Build the model in blocks to show **incremental predictive power**.

| Block | Predictors Added | Purpose |
|---|---|---|
| Block 1 | Demographics (gender, income, residence, CGPA, age) | Baseline variance explained |
| Block 2 | PFAS total score | Financial anxiety contribution |
| Block 3 | Version (A vs B) | Order bias effect above demographics + PFAS |
| Block 4 | Version × PFAS (interaction) | Does order bias depend on anxiety level? |

**Key output per block:**
- R², Adjusted R², ΔR², ΔF (significance of added variance)

```r
# Block 1
m1 <- lm(pss_total_score ~ gender + family_income + residence_type + cgpa_range + student_age,
         data = data)

# Block 2
m2 <- update(m1, . ~ . + pfas_total_score)

# Block 3
m3 <- update(m2, . ~ . + version)

# Block 4 (interaction)
m4 <- update(m3, . ~ . + version:pfas_total_score)

# Incremental F-tests
anova(m1, m2, m3, m4)
```

### 8.3 Regression Diagnostics

After fitting, check:

| Diagnostic | Test/Plot | What it detects |
|---|---|---|
| Residual normality | Shapiro-Wilk on residuals, Q-Q plot | Normality assumption |
| Homoscedasticity | Breusch-Pagan test, residual vs. fitted plot | Equal variance assumption |
| Linearity | Partial regression plots | Linear relationship |
| Influential points | Cook's D > 4/n → influential | Leverage outliers |
| Independence | Durbin-Watson test (~2.0 expected) | Autocorrelation |

```r
library(lmtest)
# Breusch-Pagan heteroscedasticity test
bptest(m3)
# Durbin-Watson
dwtest(m3)
# Cook's D
plot(cooks.distance(m3), type="h")
abline(h = 4/nrow(data), col="red")
```

### 8.4 Ordinal Logistic Regression (Score Categories as DV)

Convert PSS scores to ordered categories (Low / Moderate / High) and model them as ordinal outcomes:

**PSS Category:**
- Low: 0–13
- Moderate: 14–26
- High: 27–40

```r
library(MASS)
data$pss_cat <- cut(data$pss_total_score,
                    breaks = c(-Inf, 13, 26, Inf),
                    labels = c("Low", "Moderate", "High"),
                    ordered_result = TRUE)

ordinal_model <- polr(pss_cat ~ version + pfas_total_score + gender + family_income,
                      data = data, Hess = TRUE)
summary(ordinal_model)

# Odds ratios
exp(coef(ordinal_model))
```

### 8.5 Binary Logistic Regression (High Stress)

Dichotomize: High Stress (PSS ≥ 27) vs. Not High Stress (PSS < 27).

Model the **probability of being in the High Stress category** as a function of version + demographics.

```r
data$high_stress <- as.integer(data$pss_total_score >= 27)

logit_model <- glm(high_stress ~ version + pfas_total_score + gender + family_income,
                   data = data, family = binomial(link = "logit"))
summary(logit_model)

# Odds ratios + 95% CI
exp(cbind(OR = coef(logit_model), confint(logit_model)))

# Model fit: Hosmer-Lemeshow test
library(ResourceSelection)
hoslem.test(data$high_stress, fitted(logit_model))
```

---

## 9. Phase 7 — Mediation & Moderation

### 9.1 Moderation Analysis (Interaction Effect)

**Question:** Does the effect of question order (Version A vs B) on PSS differ depending on financial anxiety level?

**Model:**
PSS = β₀ + β₁(Version) + β₂(PFAS) + **β₃(Version × PFAS)** + ε

- If **β₃ is significant** → PFAS moderates the order effect
- Simple slopes analysis: Plot the relationship at ±1 SD of PFAS

```r
library(interactions)

# Mean-center PFAS before creating interaction (reduces multicollinearity)
data$pfas_c <- scale(data$pfas_total_score, center = TRUE, scale = FALSE)
data$version_num <- ifelse(data$version == "B", 1, 0)

mod_model <- lm(pss_total_score ~ version_num * pfas_c, data = data)
summary(mod_model)

# Simple slopes plot
interact_plot(mod_model, pred = pfas_c, modx = version_num,
              modx.labels = c("Version A","Version B"),
              plot.points = TRUE)

# Johnson-Neyman regions of significance
johnson_neyman(mod_model, pred = version_num, modx = pfas_c)
```

### 9.2 Mediation Analysis

**Question:** In Version B, does financial anxiety (PFAS score) *mediate* the path from question order to perceived stress?

This tests whether: Version → PFAS score → PSS score (indirect effect)

**Baron-Kenny Steps + Bootstrapped Indirect Effect:**

```
Path a: Version → PFAS (does order affect FA score?)
Path b: PFAS → PSS (controlling for Version)
Path c: Version → PSS (total effect)
Path c': Version → PSS (controlling for PFAS) [direct effect]

Indirect effect = a × b
```

**Why bootstrap?** The sampling distribution of a×b is non-normal; bootstrap CIs are more accurate.

```r
library(mediation)

# Path a: Version → PFAS
path_a <- lm(pfas_total_score ~ version, data = data)

# Path c': Version → PSS controlling PFAS
path_c_prime <- lm(pss_total_score ~ version + pfas_total_score, data = data)

# Mediation with 5000 bootstrap samples
med_result <- mediate(path_a, path_c_prime,
                      treat = "version",
                      mediator = "pfas_total_score",
                      boot = TRUE, sims = 5000)
summary(med_result)

# Reports:
# ACME (Average Causal Mediation Effect = indirect effect)
# ADE (Average Direct Effect)
# Total Effect
# % Mediated
```

**Bootstrapped CI interpretation:**
- If the 95% bootstrapped CI for the indirect effect (a×b) **does not include zero** → mediation is significant

**Sobel Test (classical, supplementary):**
$$z = \frac{a \times b}{\sqrt{b^2 s_a^2 + a^2 s_b^2}}$$

---

## 10. Phase 8 — Advanced / Robust Methods

### 10.1 Permutation / Randomization Test

The most assumption-free test. Randomly shuffles group labels many times and computes the test statistic to build an empirical null distribution.

```r
library(coin)

# Permutation t-test (no distributional assumptions)
perm_result <- independence_test(pss_total_score ~ factor(version),
                                 data = data,
                                 distribution = approximate(nresample = 10000))
pvalue(perm_result)
```

### 10.2 Bootstrap Confidence Intervals

Resample with replacement to construct bias-corrected CIs without assuming normality.

```r
library(boot)

# Bootstrap mean difference
boot_fn <- function(data, indices) {
  d <- data[indices,]
  mean(d$pss_total_score[d$version=="B"]) - mean(d$pss_total_score[d$version=="A"])
}

boot_result <- boot(data, boot_fn, R = 10000)
boot.ci(boot_result, type = c("perc","bca"))  # BCa CI preferred
```

### 10.3 Robust Regression (Huber M-Estimation)

When outliers or heteroscedasticity are present, robust regression downweights influential observations.

```r
library(MASS)
robust_model <- rlm(pss_total_score ~ version + pfas_total_score + gender,
                    data = data, method = "MM")
summary(robust_model)
```

### 10.4 Quantile Regression

Instead of just comparing means, test whether the **distribution** of PSS scores differs at different quantiles (25th, 50th, 75th, 90th percentile). This reveals whether order effects are stronger for high-stress vs low-stress students.

```r
library(quantreg)
qr_25  <- rq(pss_total_score ~ version, data = data, tau = 0.25)
qr_50  <- rq(pss_total_score ~ version, data = data, tau = 0.50)  # Median regression
qr_75  <- rq(pss_total_score ~ version, data = data, tau = 0.75)
qr_90  <- rq(pss_total_score ~ version, data = data, tau = 0.90)

# Test all quantiles simultaneously
qr_all <- rq(pss_total_score ~ version, data = data, tau = seq(0.1, 0.9, 0.1))
plot(summary(qr_all))
```

### 10.5 Partial Correlation

**Question:** What is the correlation between PFAS and PSS, controlling for demographics (gender, income)?

$$r_{xy.z} = \frac{r_{xy} - r_{xz} r_{yz}}{\sqrt{(1-r_{xz}^2)(1-r_{yz}^2)}}$$

```r
library(ppcor)
pcor.test(data$pss_total_score, data$pfas_total_score,
          data[,c("student_age","family_income_num")])
```

### 10.6 Canonical Correlation Analysis

Examines the relationship between **two sets** of variables:
- Set 1 (PSS item scores): pss_01 to pss_10
- Set 2 (PFAS item scores): pfas_01 to pfas_07

Identifies the linear combinations of each set that are maximally correlated.

```r
library(CCA)
cc_result <- cc(pss_items, pfas_items)
plt.cc(cc_result, type = "b")
```

---

## 11. Phase 9 — Non-parametric Suite

### 11.1 Kruskal-Wallis Test (3+ Groups)

If you extend analysis across 3+ groups (e.g., income categories for PSS):

```r
kruskal.test(pss_total_score ~ family_income, data = data)

# Post-hoc: Dunn's test with Bonferroni correction
library(dunn.test)
dunn.test(data$pss_total_score, data$family_income, method="bonferroni")
```

### 11.2 Spearman's ρ and Kendall's τ (Correlation)

| Coefficient | Use when |
|---|---|
| Pearson's r | Both variables normal, no extreme outliers |
| Spearman's ρ | Non-normal, ordinal, or with outliers |
| Kendall's τ | Small samples; more robust; preferred by many statisticians |

```r
cor.test(data$pfas_total_score, data$pss_total_score, method = "spearman")
cor.test(data$pfas_total_score, data$pss_total_score, method = "kendall")
```

### 11.3 Wilcoxon Signed-Rank Test

Not directly applicable here (no paired data), but useful **if** you compare any pre-post design within the same participants.

### 11.4 Jonckheere-Terpstra Trend Test

If income categories are ordered (Low → Medium → High), test for a monotone trend in PSS or PFAS scores:

```r
library(clinfun)
jonckheere.test(data$pss_total_score, as.numeric(data$income_ordered))
```

---

## 12. Phase 10 — Bayesian Analysis

### 12.1 Bayesian Independent Samples t-test (Bayes Factor)

The Bayes Factor (BF₁₀) quantifies **evidence for H₁ vs H₀**, rather than just a binary reject/fail-to-reject decision.

$$BF_{10} = \frac{P(\text{data} | H_1)}{P(\text{data} | H_0)}$$

| BF₁₀ | Evidence for H₁ |
|---|---|
| 1 – 3 | Anecdotal |
| 3 – 10 | Moderate |
| 10 – 30 | Strong |
| 30 – 100 | Very Strong |
| > 100 | Extreme |
| < 1 | Evidence for H₀ |

```r
library(BayesFactor)
bf_result <- ttestBF(formula = pss_total_score ~ version, data = data)
print(bf_result)
extractBF(bf_result)$bf  # Numeric BF₁₀
```

### 12.2 Bayesian Regression

```r
library(BayesFactor)
bf_reg <- regressionBF(pss_total_score ~ version + pfas_total_score + gender,
                       data = data)
plot(bf_reg)  # Compare all model permutations
```

### 12.3 Posterior Distribution Analysis

```r
library(rstanarm)
bayes_model <- stan_glm(pss_total_score ~ version + pfas_total_score,
                        data = data,
                        prior = normal(0, 2.5),  # Weakly informative prior
                        chains = 4, iter = 4000, seed = 42)
summary(bayes_model)
posterior_interval(bayes_model, prob = 0.95)  # 95% Credible Interval
```

**Key Bayesian advantage:** The 95% Credible Interval has a direct probability interpretation: "There is a 95% probability that the true effect lies in this interval" (unlike the frequentist CI).

---

## 13. Phase 11 — Multiple Comparison Corrections

When running many tests, the probability of at least one false positive (Type I error) inflates. Apply corrections:

| Method | Controls | How |
|---|---|---|
| **Bonferroni** | Family-wise error rate (FWER) | α_adj = α / k; very conservative |
| **Holm-Bonferroni** | FWER | Step-down; less conservative than Bonferroni |
| **Benjamini-Hochberg (FDR)** | False Discovery Rate | Controls expected proportion of false positives; less conservative |
| **Benjamini-Yekutieli** | FDR under dependence | More conservative than B-H |

**Recommended for this study:** Use **Holm-Bonferroni** for primary family of tests (more powerful than Bonferroni), and **FDR** for exploratory subgroup analyses.

```r
# Collect all p-values
p_values <- c(0.032, 0.018, 0.260, 0.041, 0.003, 0.087)  # example

# Bonferroni
p.adjust(p_values, method = "bonferroni")
# Holm
p.adjust(p_values, method = "holm")
# Benjamini-Hochberg (FDR)
p.adjust(p_values, method = "BH")
```

---

## 14. Phase 12 — Sensitivity Analysis

### 14.1 Exclusion Criteria Sensitivity

Re-run primary analysis under three different inclusion rules:

| Analysis | Rule |
|---|---|
| **Primary** | Exclude failed attention check only |
| **Strict** | Exclude failed AC + straight-liners + multivariate outliers |
| **Lenient** | Include all responses (no exclusion) |

If results are consistent across all three → findings are robust.

### 14.2 Effect of Outlier Removal

Run the primary t-test:
1. With all valid data
2. After removing univariate outliers (|Z| > 3)
3. After removing multivariate outliers (Mahalanobis D² > 13.82)

Report whether conclusions change.

### 14.3 Robustness to α Level

Report exact p-values and confidence intervals so readers can apply their own α threshold.

Also report 90% and 99% CIs alongside the standard 95% CI.

### 14.4 Effect Size Stability (Bootstrapped)

```r
# Bootstrap 10,000 samples and compute d each time
boot_d <- function(data, indices) {
  d <- data[indices,]
  m_A <- mean(d$pss_total_score[d$version=="A"])
  m_B <- mean(d$pss_total_score[d$version=="B"])
  sp <- sqrt(((sum(d$version=="A")-1)*var(d$pss_total_score[d$version=="A"]) +
              (sum(d$version=="B")-1)*var(d$pss_total_score[d$version=="B"])) /
             (nrow(d)-2))
  (m_B - m_A) / sp
}
boot_d_result <- boot(data, boot_d, R=10000)
boot.ci(boot_d_result, type="bca")
```

---

## 15. Complete R Code Pipeline

```r
# ============================================================
# Full Analysis Pipeline
# RU Statistics Dept — Question Order Bias Study
# ============================================================

# 0. Libraries -----------------------------------------------
library(dplyr); library(tidyr); library(ggplot2)
library(psych); library(lavaan); library(car)
library(nortest); library(lmtest)
library(effectsize); library(pwr)
library(mediation); library(interactions)
library(quantreg); library(MASS)
library(BayesFactor); library(boot)
library(coin); library(dunn.test)
library(naniar); library(mice)
library(MVN); library(biotools)

# 1. Load & clean data ----------------------------------------
data <- read.csv("responses.csv") %>%
  filter(attention_check_passed == TRUE,
         !is.na(pfas_total_score),
         !is.na(pss_total_score))

# Reverse-score PSS items
pss_rev <- c("pss_04","pss_05","pss_07","pss_08")
data[,pss_rev] <- 4 - data[,pss_rev]
data$pss_total_score_calc <- rowSums(data[,paste0("pss_0",c("1","2","3","4","5","6","7","8","9","10"))])

# 2. Descriptive statistics -----------------------------------
data %>% group_by(version) %>%
  summarise(n=n(),
            pss_mean=mean(pss_total_score), pss_sd=sd(pss_total_score),
            pss_med=median(pss_total_score), pss_iqr=IQR(pss_total_score),
            pfas_mean=mean(pfas_total_score), pfas_sd=sd(pfas_total_score))

# 3. Reliability ----------------------------------------------
pfas_items <- data[,paste0("pfas_0",1:7)]
pss_items  <- data[,paste0("pss_0",c("1","2","3","4","5","6","7","8","9","10"))]
psych::alpha(pfas_items)
psych::alpha(pss_items)
psych::omega(pfas_items)

# 4. Normality ------------------------------------------------
shapiro.test(data$pss_total_score[data$version=="A"])
shapiro.test(data$pss_total_score[data$version=="B"])
nortest::ad.test(data$pss_total_score[data$version=="A"])

# 5. Homogeneity of variance ----------------------------------
car::leveneTest(pss_total_score ~ version, data=data)

# 6. Outlier detection ----------------------------------------
maha <- mahalanobis(data[,c("pfas_total_score","pss_total_score")],
                    colMeans(data[,c("pfas_total_score","pss_total_score")]),
                    cov(data[,c("pfas_total_score","pss_total_score")]))
data$mv_outlier <- maha > qchisq(0.999, df=2)
cat("Multivariate outliers:", sum(data$mv_outlier), "\n")

# 7. Primary test: t-test / Mann-Whitney ----------------------
t.test(pss_total_score ~ version, data=data, var.equal=FALSE)
wilcox.test(pss_total_score ~ version, data=data, exact=FALSE)
effectsize::cohens_d(pss_total_score ~ version, data=data)
effectsize::hedges_g(pss_total_score ~ version, data=data)

# 8. Power analysis -------------------------------------------
pwr::pwr.t.test(d=0.5, sig.level=0.05, power=0.80, type="two.sample")

# 9. MANOVA ---------------------------------------------------
man <- manova(cbind(pss_total_score, pfas_total_score) ~ version, data=data)
summary(man, test="Pillai")
summary(man, test="Wilks")
summary.aov(man)

# 10. Hierarchical regression ---------------------------------
m1 <- lm(pss_total_score ~ gender + family_income + cgpa_range, data=data)
m2 <- update(m1, .~. + pfas_total_score)
m3 <- update(m2, .~. + version)
m4 <- update(m3, .~. + version:pfas_total_score)
anova(m1, m2, m3, m4)

# 11. Moderation ----------------------------------------------
data$pfas_c <- scale(data$pfas_total_score, scale=FALSE)
data$version_num <- as.integer(data$version=="B")
mod <- lm(pss_total_score ~ version_num * pfas_c, data=data)
summary(mod)
interactions::interact_plot(mod, pred=pfas_c, modx=version_num)

# 12. Mediation -----------------------------------------------
path_a   <- lm(pfas_total_score ~ version, data=data)
path_cprime <- lm(pss_total_score ~ version + pfas_total_score, data=data)
med <- mediation::mediate(path_a, path_cprime, treat="version",
                          mediator="pfas_total_score", boot=TRUE, sims=5000)
summary(med)

# 13. Quantile regression -------------------------------------
library(quantreg)
for(tau in c(0.25, 0.50, 0.75)) {
  cat("\n--- Tau =", tau, "---\n")
  print(summary(rq(pss_total_score ~ version, data=data, tau=tau)))
}

# 14. Bayesian t-test -----------------------------------------
library(BayesFactor)
bf <- ttestBF(formula=pss_total_score ~ version, data=data)
print(bf)

# 15. Multiple comparison correction -------------------------
p_vals <- c(0.040, 0.023, 0.310, 0.062, 0.004)  # Replace with actual p-values
p.adjust(p_vals, method="holm")
p.adjust(p_vals, method="BH")

# 16. Permutation test ----------------------------------------
library(coin)
independence_test(pss_total_score ~ factor(version), data=data,
                  distribution=approximate(nresample=10000))

# 17. Correlation (PFAS ↔ PSS) --------------------------------
cor.test(data$pfas_total_score, data$pss_total_score, method="pearson")
cor.test(data$pfas_total_score, data$pss_total_score, method="spearman")
cor.test(data$pfas_total_score, data$pss_total_score, method="kendall")

# 18. Chi-square (demographic balance) ------------------------
chisq.test(table(data$version, data$gender))
chisq.test(table(data$version, data$residence_type))

cat("\n=== Analysis Complete ===\n")
```

---

## 16. Master Test Summary Table

| Phase | # | Test | Purpose | Assumption | Effect Size |
|---|---|---|---|---|---|
| Pre | 1 | Little's MCAR Test | Missing data mechanism | — | — |
| Pre | 2 | Mahalanobis D² | Multivariate outliers | — | — |
| Pre | 3 | Straight-lining check | Careless responding | — | — |
| Reliability | 4 | Cronbach's α | Internal consistency | Tau-equivalence | α value |
| Reliability | 5 | McDonald's ω | Reliability | Congeneric items | ω value |
| Reliability | 6 | CFA | Structural validity | Multivariate normality | CFI, RMSEA |
| Reliability | 7 | Measurement Invariance | Cross-group validity | CFA fit | ΔCFI |
| Assumption | 8 | Shapiro-Wilk / AD | Normality | — | — |
| Assumption | 9 | Levene's Test | Homogeneity of variance | — | — |
| Assumption | 10 | Breusch-Pagan | Heteroscedasticity | — | — |
| Assumption | 11 | VIF | Multicollinearity | — | — |
| Primary | 12 | **Independent t-test / Welch** | **Order bias on PSS** | Normality + homogeneity | Cohen's d / Hedges' g |
| Primary | 13 | **Mann-Whitney U** | Order bias (non-parametric) | — | r = Z/√N |
| Primary | 14 | Permutation test | Order bias (assumption-free) | — | — |
| Power | 15 | A priori power | Sample size planning | — | — |
| Power | 16 | Post-hoc power | Achieved power | — | 1−β |
| Multivariate | 17 | MANOVA (Pillai / Wilks) | Both DVs simultaneously | MVN, Box's M | Partial η² |
| Multivariate | 18 | DFA | Discrimination function | MVN | Canonical r |
| Regression | 19 | Hierarchical regression | Incremental prediction | Normality, homoscedasticity | R², ΔR² |
| Regression | 20 | Ordinal logistic | Stress category as DV | — | Nagelkerke R² |
| Regression | 21 | Binary logistic | High stress vs not | — | Odds Ratio, AUC |
| Regression | 22 | Quantile regression | Effects at all quantiles | — | — |
| Moderation | 23 | Interaction regression | Order × PFAS interaction | Normality | η² |
| Mediation | 24 | Bootstrapped mediation | PFAS as mediator | — | Indirect effect CI |
| Mediation | 25 | Sobel test | Mediation (classical) | Normality of indirect | z |
| Robust | 26 | Robust M-regression | Outlier-insensitive model | — | — |
| Robust | 27 | Bootstrap CI | Mean diff without normality | — | BCa CI |
| Correlation | 28 | Pearson's r | Linear association | Bivariate normality | r, r² |
| Correlation | 29 | Spearman's ρ | Monotone association | — | ρ |
| Correlation | 30 | Kendall's τ | Concordance | — | τ |
| Correlation | 31 | Partial correlation | PFAS–PSS controlling demos | — | r_partial |
| Correlation | 32 | Canonical correlation | Two variable-sets | MVN | Canonical r² |
| Non-param | 33 | Kruskal-Wallis | 3+ group comparison | — | η²_H |
| Non-param | 34 | Jonckheere-Terpstra | Ordered group trend | — | — |
| Non-param | 35 | Dunn's test | Post-hoc pairwise | — | — |
| Bayesian | 36 | Bayes Factor t-test | Evidence quantification | — | BF₁₀ |
| Bayesian | 37 | Bayesian regression | Posterior inference | — | 95% Credible Interval |
| Subgroup | 38 | Chi-square (demographic) | Balance check | Expected freq ≥ 5 | Cramér's V |
| Subgroup | 39 | Subgroup t-tests | Moderation exploration | Per subgroup | Cohen's d |
| Correction | 40 | Holm / FDR | Multiple comparison control | — | Adjusted p-values |
| Sensitivity | 41 | Exclusion criteria sensitivity | Result robustness | — | — |

---

## 17. APA Reporting Templates

### For t-test:
> An independent samples t-test (Welch's) indicated that PSS-10 scores were significantly higher in Version B (*M* = XX.X, *SD* = X.X) than in Version A (*M* = XX.X, *SD* = X.X), *t*(XX) = X.XX, *p* = .XXX, 95% CI [X.XX, X.XX], *d* = X.XX, indicating a **[small/medium/large]** effect.

### For Mann-Whitney U:
> A Mann–Whitney U test indicated that PSS-10 scores were significantly higher for Version B (*Mdn* = XX) than for Version A (*Mdn* = XX), *U* = XXXX, *z* = X.XX, *p* = .XXX, *r* = X.XX.

### For MANOVA:
> A one-way MANOVA revealed a significant multivariate effect of survey version on the combination of PSS-10 and PFAS scores, Pillai's trace = X.XX, *F*(2, XXX) = X.XX, *p* = .XXX, partial η² = X.XX.

### For mediation:
> A bootstrapped mediation analysis (5,000 samples) indicated that the indirect effect of survey version on PSS-10 scores through PFAS scores was significant: *b* = X.XX, 95% BCa CI [X.XX, X.XX], *κ²* = X.XX.

### For Bayesian t-test:
> A Bayesian independent samples t-test provided **[moderate/strong]** evidence in favor of the alternative hypothesis (*BF₁₀* = XX.X), suggesting that the PSS-10 scores differ between the two survey versions.

---

## 18. References

1. Archuleta, K. L., Dale, A., & Spann, S. M. (2013). College students and financial distress. *Journal of Financial Counseling and Planning, 24*(2), 50–62.
2. Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. *Journal of Health and Social Behavior, 24*(4), 385–396.
3. Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences* (2nd ed.). Lawrence Erlbaum.
4. Baron, R. M., & Kenny, D. A. (1986). The moderator-mediator variable distinction. *Journal of Personality and Social Psychology, 51*(6), 1173–1182.
5. Hayes, A. F. (2022). *Introduction to Mediation, Moderation, and Conditional Process Analysis* (3rd ed.). Guilford Press.
6. Tourangeau, R., & Rasinski, K. A. (1988). Cognitive processes underlying context effects. *Psychological Bulletin, 103*(3), 299–314.
7. Hu, L., & Bentler, P. M. (1999). Cutoff criteria for fit indexes in covariance structure analysis. *Structural Equation Modeling, 6*(1), 1–55.
8. Rouder, J. N., Speckman, P. L., Sun, D., Morey, R. D., & Iverson, G. (2009). Bayesian t tests. *Psychonomic Bulletin & Review, 16*(2), 225–237.
9. Koenker, R. (2005). *Quantile Regression.* Cambridge University Press.
10. Preacher, K. J., & Hayes, A. F. (2008). Asymptotic and resampling strategies for mediation. *Behavior Research Methods, 40*(3), 879–891.
11. Levene, H. (1960). Robust tests for equality of variances. In *Contributions to Probability and Statistics* (pp. 278–292). Stanford University Press.
12. Benjamini, Y., & Hochberg, Y. (1995). Controlling the false discovery rate. *Journal of the Royal Statistical Society Series B, 57*(1), 289–300.
13. Vandenberg, R. J., & Lance, C. E. (2000). A review and synthesis of the measurement invariance literature. *Organizational Research Methods, 3*(1), 4–70.
14. Little, R. J. A. (1988). A test of missing completely at random. *Journal of the American Statistical Association, 83*(404), 1198–1202.
15. George, D., & Mallery, P. (2010). *SPSS for Windows Step by Step* (10th ed.). Pearson.

---

*Prepared for 4th Year B.Sc. Statistics, Department of Statistics, Rajshahi University.*
*This document covers 41 distinct statistical procedures across 12 analysis phases.*
