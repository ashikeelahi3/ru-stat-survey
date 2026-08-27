# Sample Size Determination Guide
## Study on Question Order Bias — Financial Anxiety & Perceived Stress
### Department of Statistics, Rajshahi University

---

> [!IMPORTANT]
> Sample size is **not one number** — it depends on **which test** you run and **what effect size** you expect.
> This guide gives you the required N for every test in your analysis plan.

---

## 1. The Power Analysis Framework

Power analysis is governed by four quantities. Fix any three → the fourth is determined:

| Quantity | Symbol | Standard Value |
|---|---|---|
| Significance level (Type I error) | α | 0.05 |
| Statistical Power (1 − Type II error) | 1 − β | **0.80** (minimum) or **0.90** (preferred for academic work) |
| Effect size | d / f / f² / w / r | Depends on test |
| Sample size | N | **What we want to find** |

### Why power = 0.80?
- Power = 0.80 means you have an 80% chance of detecting a real effect
- If power = 0.80 and H₁ is true → 20% chance of missing the effect (Type II error, β = 0.20)
- Cohen (1988) established 0.80 as the **conventional minimum** for behavioral sciences
- For a thesis/dissertation, **0.90 is recommended** to be extra safe

---

## 2. PRIMARY TEST — Independent Samples t-test (Order Bias on PSS)

### Formula

$$n_{per\,group} = \frac{2(z_{\alpha/2} + z_{\beta})^2}{d^2}$$

For α = 0.05 (two-tailed), power = 0.80:
- z_{α/2} = 1.96
- z_β = 0.84
- (z_{α/2} + z_β)² = (1.96 + 0.84)² = 7.84

So: **n ≈ 16 / d²** per group

### Required N by Effect Size

| Effect | Cohen's d | N per group | Total N | Practical Label |
|---|---|---|---|---|
| Very small | 0.10 | 1,571 | 3,142 | Very hard to detect |
| Small | 0.20 | 394 | 788 | Subtle question order effect |
| **Medium** | **0.50** | **64** | **128** | **Most likely for order bias** |
| Large | 0.80 | 26 | 52 | Strong priming effect |
| Very large | 1.00 | 17 | 34 | Rarely seen in survey research |

### At Power = 0.90 (Recommended for Thesis)

| Effect | Cohen's d | N per group | Total N |
|---|---|---|---|
| Small | 0.20 | 527 | 1,054 |
| **Medium** | **0.50** | **85** | **170** |
| Large | 0.80 | 34 | 68 |

### What effect size should you expect?

Question order bias research typically yields **small to medium effects (d = 0.20–0.50)**:
- Schuman & Presser (1981) found small effects in attitude surveys
- Tourangeau & Rasinski (1988) found d ≈ 0.20–0.35 for context effects
- To be **conservative and safe**, plan for **d = 0.30**

| d = 0.30 | Power = 0.80 | Power = 0.90 |
|---|---|---|
| N per group | 176 | 235 |
| **Total N** | **352** | **470** |

---

## 3. SAMPLE SIZE FOR EVERY TEST IN YOUR ANALYSIS

### 3.1 MANOVA (PSS + PFAS simultaneously)

Uses **Cohen's f** effect size (analogous to d but for multivariate tests):

| Effect | f | N per group | Total N |
|---|---|---|---|
| Small | 0.10 | 197 | 394 |
| **Medium** | **0.25** | **52** | **104** |
| Large | 0.40 | 23 | 46 |

> Rule: Need at least **n > p + 1 per group** where p = number of DVs.
> With 2 DVs: minimum 3 per group — but meaningless; use power analysis instead.

```r
library(pwr)
pwr.manova.test(p = 2, f = 0.25, sig.level = 0.05, power = 0.80)
```

---

### 3.2 Multiple / Hierarchical Regression

**Green's (1991) rule:**
$$N \geq 50 + 8 \times m \quad \text{(for testing overall R²)}$$
$$N \geq 104 + m \quad \text{(for testing individual predictors)}$$

Where m = number of predictors.

| Model | m (predictors) | N for R² | N for individual β |
|---|---|---|---|
| Block 1 (demographics only) | 5 | 90 | 109 |
| Block 2 (+ PFAS) | 6 | 98 | 110 |
| Block 3 (+ Version) | 7 | 106 | 111 |
| Block 4 (+ interaction) | 8 | 114 | 112 |

**Cohen's f² for regression power:**

| Effect | f² | N (for m=7 predictors, power=0.80) |
|---|---|---|
| Small | 0.02 | 485 |
| **Medium** | **0.15** | **89** |
| Large | 0.35 | 47 |

```r
pwr.f2.test(u = 7, f2 = 0.15, sig.level = 0.05, power = 0.80)
# u = numerator df (number of predictors), v = denominator df (N - u - 1)
```

---

### 3.3 Correlation Analysis (Pearson / Spearman)

| Expected r | N (power=0.80) | N (power=0.90) |
|---|---|---|
| r = 0.10 (small) | 782 | 1,047 |
| r = 0.20 | 197 | 264 |
| **r = 0.30** | **84** | **112** |
| r = 0.50 | 29 | 38 |
| r = 0.70 | 12 | 16 |

> For PFAS–PSS correlation, expect **r = 0.40–0.60** based on anxiety-stress literature.
> With r = 0.40 → need **N = 46** (power=0.80) or **N = 61** (power=0.90)

```r
pwr.r.test(r = 0.40, sig.level = 0.05, power = 0.80)
```

---

### 3.4 Chi-Square Test (Demographic Balance Check)

Uses **Cohen's w** effect size:

| Effect | w | df=1 (2×2 table) | df=4 (gender×income) |
|---|---|---|---|
| Small | 0.10 | 785 | 1,194 |
| **Medium** | **0.30** | **88** | **133** |
| Large | 0.50 | 32 | 48 |

```r
pwr.chisq.test(w = 0.30, df = 1, sig.level = 0.05, power = 0.80)
```

---

### 3.5 Logistic Regression (Binary: High Stress vs Not)

Uses **Odds Ratio** as the effect measure. Requires:
- Expected proportion in control group (p₁)
- Expected Odds Ratio (OR)

| Expected OR | p₁ = 0.30 | p₁ = 0.40 | p₁ = 0.50 |
|---|---|---|---|
| OR = 1.5 (small) | 388 | 356 | 362 |
| **OR = 2.0 (medium)** | **112** | **104** | **108** |
| OR = 3.0 (large) | 44 | 42 | 45 |

```r
library(WebPower)
wp.logistic(p0 = 0.30, p1 = 0.50, alpha = 0.05, power = 0.80, alternative = "two.sided")
# OR: use pwr2ppl package
```

---

### 3.6 Confirmatory Factor Analysis (CFA) — Established Standards

CFA has special requirements because you're estimating *many parameters*.

| Rule | Source | Minimum N |
|---|---|---|
| Absolute minimum | Boomsma (1982) | **N ≥ 100** |
| Good fit for 10-item scale | Comrey & Lee (1992) | **N ≥ 200** |
| Preferred for RMSEA precision | MacCallum et al. (1996) | **N ≥ 200–400** |
| Items-to-participants ratio | Hair et al. (2019) | **10:1** minimum, **20:1** preferred |
| Your study (17 items total) | Hair et al. | **170 minimum, 340 preferred** |

**MacCallum et al. (1996) formula for RMSEA precision:**
$$N = \frac{\chi^2_{\alpha,df}}{(\varepsilon_0^2 - \varepsilon_a^2) \times df} + 1$$

For your PSS-10 (df ≈ 35, RMSEA₀ = 0.05, RMSEA_a = 0.00):
→ **N ≈ 230** for adequate RMSEA power

---

### 3.7 Mediation Analysis (Bootstrapped Indirect Effect)

Mediation requires larger samples because the indirect path (a × b) has lower power than direct paths.

**Fritz & MacKinnon (2007) recommendations:**

| Effect combination (a × b) | N for 80% power | N for 90% power |
|---|---|---|
| Small × Small | 14,000+ | 20,000+ |
| Small × Medium | 3,313 | 4,408 |
| Medium × Medium | 339 | 459 |
| **Medium × Large** | **106** | **143** |
| Large × Large | 49 | 65 |

> In your study: Version → PFAS (path a) may be small (randomization should minimize this); PFAS → PSS (path b) is likely medium-large. Assume **Medium × Medium → N ≈ 339**.

```r
library(pwr)
# Monte Carlo simulation for mediation power
library(bmem)
# Or use the online tool: https://davidakenny.net/cm/mediate.htm
```

---

### 3.8 Bayesian t-test (Bayes Factor)

For Bayesian tests, you need a **"minimum detectable BF"** rather than power. Standard:
- Target BF₁₀ ≥ 3 (moderate evidence)
- Target BF₁₀ ≥ 10 (strong evidence)

With d = 0.50 (medium effect):
- BF₁₀ ≥ 3 requires approximately **N = 50 total** (25 per group)
- BF₁₀ ≥ 10 requires approximately **N = 80 total** (40 per group)

---

## 4. RULES OF THUMB (Classical)

These are widely cited but less rigorous than power analysis:

| Rule | Source | Minimum N | Context |
|---|---|---|---|
| **N ≥ 30 per group** | Central Limit Theorem | 60 total | t-test, CLT applies |
| **N ≥ 15 per group** | Gay et al. (2012) | 30 total | Causal-comparative experimental |
| **N ≥ 30 per group** | Fraenkel et al. (2019) | 60 total | Experimental research |
| **10:1 items-to-N** | Hair et al. (2019) | 170 | Factor analysis (17 items) |
| **20:1 items-to-N** | Comrey & Lee (1992) | 340 | Preferred for FA |
| **N ≥ 200** | Comrey & Lee (1992) | 200 | "Fair" for factor analysis |
| **N ≥ 50 + 8m** | Green (1991) | ~115 | Multiple regression (m=8) |
| **N ≥ 200** | Kline (2016) | 200 | SEM / CFA |

---

## 5. KREJCIE & MORGAN TABLE (Population-Based)

If your target population (RU students) has a known size, use the **Krejcie & Morgan (1970)** table:

| Population (N) | Required Sample (n) |
|---|---|
| 500 | 217 |
| 1,000 | 278 |
| 2,000 | 322 |
| 3,000 | 341 |
| 5,000 | 357 |
| 10,000 | 370 |
| ∞ | 384 |

**Formula:**
$$n = \frac{\chi^2 N p (1-p)}{e^2(N-1) + \chi^2 p(1-p)}$$

Where:
- χ² = 3.841 (from χ² table, df=1, α=0.05)
- p = 0.50 (maximum variability — most conservative)
- e = 0.05 (5% margin of error)

```r
# Krejcie-Morgan for population N
krejcie_morgan <- function(N, e=0.05, p=0.5, alpha=0.05) {
  chi2 <- qchisq(1-alpha, df=1)
  ceiling((chi2 * N * p * (1-p)) / (e^2*(N-1) + chi2*p*(1-p)))
}
krejcie_morgan(5000)  # Example: 5000 RU students
```

---

## 6. CONSOLIDATED RECOMMENDATION

### The Limiting Factor Principle
Your required sample size = the **largest N** demanded by any of your primary tests.

| Test | Required N (total, power=0.80) | Required N (total, power=0.90) |
|---|---|---|
| Primary t-test (d=0.30) | 352 | 470 |
| Primary t-test (d=0.50) | 128 | 170 |
| Regression (medium f²=0.15) | ~115 | ~160 |
| Correlation (r=0.40) | 46 | 61 |
| Chi-square balance check | 88 | 119 |
| CFA (Hair 10:1 rule) | 170 | 340 |
| Mediation (Med×Med) | 339 | 459 |
| Logistic regression (OR=2.0) | 108 | ~145 |

### ✅ Final Recommendation

> [!IMPORTANT]
> **Minimum: 200 total (100 per group)**
> **Recommended: 300–400 total (150–200 per group)**
> **Ideal for all tests including CFA + mediation: 400–500 total**

| Goal | N per group | Total N |
|---|---|---|
| Bare minimum (t-test only, d=0.5, power=0.80) | 64 | **128** |
| Good (covers most tests, d=0.3, power=0.80) | 176 | **352** |
| **Strong (covers CFA + mediation + power=0.90)** | **200** | **≥400** |
| Publication-ready (very conservative) | 250 | 500 |

### Add 15–20% buffer for attrition:
- Attention check failures (historically 10–20% in online surveys)
- Incomplete responses
- Outlier exclusions

**If targeting N = 200 per group → Recruit N = 240 per group (480 total)**

---

## 7. R Code — Power Curves (Visualize Everything)

```r
library(pwr)
library(ggplot2)
library(dplyr)

# Generate power curve for t-test
d_vals <- seq(0.1, 1.0, 0.05)
n_vals <- sapply(d_vals, function(d) {
  ceiling(pwr.t.test(d=d, sig.level=0.05, power=0.80, type="two.sample")$n)
})

df <- data.frame(d = d_vals, n_per_group = n_vals, total_n = n_vals * 2)

ggplot(df, aes(x=d, y=total_n)) +
  geom_line(color="steelblue", size=1.2) +
  geom_point(color="steelblue") +
  geom_hline(yintercept=400, linetype="dashed", color="red", size=1) +
  geom_vline(xintercept=0.30, linetype="dotted", color="orange") +
  annotate("text", x=0.32, y=600, label="d = 0.30 (expected)", color="orange") +
  annotate("text", x=0.7, y=420, label="N = 400 (recommended)", color="red") +
  labs(title = "Required Sample Size vs Effect Size",
       subtitle = "Independent t-test, α = 0.05, Power = 0.80",
       x = "Effect Size (Cohen's d)",
       y = "Total Sample Size (N)") +
  theme_minimal()

# Power curve: show power at different N for d=0.30
n_range <- seq(50, 600, 10)
power_vals <- sapply(n_range, function(n) {
  pwr.t.test(d=0.30, n=n, sig.level=0.05, type="two.sample")$power
})

data.frame(n=n_range, power=power_vals) %>%
  ggplot(aes(x=n, y=power)) +
  geom_line(color="darkgreen", size=1.2) +
  geom_hline(yintercept=c(0.80, 0.90), linetype="dashed", color=c("orange","red")) +
  annotate("text", x=500, y=0.81, label="80% power", color="orange") +
  annotate("text", x=500, y=0.91, label="90% power", color="red") +
  labs(title = "Achieved Power vs Sample Size (d = 0.30)",
       x = "Total Sample Size (N)", y = "Statistical Power") +
  theme_minimal()
```

---

## 8. Summary Table for Thesis Write-up

When you write your Methods section, report like this:

> *"Sample size was determined using a priori power analysis (Cohen, 1988; Faul et al., 2009). For the primary hypothesis test (independent samples t-test), assuming a medium effect size (d = 0.50) based on prior question order bias literature (Tourangeau & Rasinski, 1988), α = .05 (two-tailed), and desired power of 0.80, the minimum required sample size was n = 64 per group (N = 128 total). To additionally satisfy CFA requirements (Hair et al., 2019; minimum 10:1 item-to-participant ratio for 17 items: N ≥ 170) and allow for up to 20% exclusion due to failed attention checks, a target of N = 200 per group (N = 400 total) was adopted."*

---

## 9. Online Tools (No Coding Required)

| Tool | URL | Best for |
|---|---|---|
| G*Power 3.1 | https://www.psychologie.hhu.de/gpower | All common tests |
| WebPower (R Shiny) | https://webpower.psychstat.org | Advanced tests |
| PASS Sample Size | Commercial | Professional use |
| Soper's Calculator | https://danielsoper.com/statcalc | Quick estimates |
| David Kenny's Tool | https://davidakenny.net/cm/mediate.htm | Mediation specifically |

---

## 10. References

1. Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences* (2nd ed.). Lawrence Erlbaum.
2. Faul, F., Erdfelder, E., Lang, A.-G., & Buchner, A. (2007). G*Power 3: A flexible statistical power analysis program. *Behavior Research Methods, 39*, 175–191.
3. Green, S. B. (1991). How many subjects does it take to do a regression analysis? *Multivariate Behavioral Research, 26*(3), 499–510.
4. Hair, J. F., Black, W. C., Babin, B. J., & Anderson, R. E. (2019). *Multivariate Data Analysis* (8th ed.). Cengage.
5. Krejcie, R. V., & Morgan, D. W. (1970). Determining sample size for research activities. *Educational and Psychological Measurement, 30*(3), 607–610.
6. MacCallum, R. C., Browne, M. W., & Sugawara, H. M. (1996). Power analysis and determination of sample size for covariance structure modeling. *Psychological Methods, 1*(2), 130–149.
7. Fritz, M. S., & MacKinnon, D. P. (2007). Required sample size to detect the mediated effect. *Psychological Science, 18*(3), 233–239.
8. Comrey, A. L., & Lee, H. B. (1992). *A First Course in Factor Analysis* (2nd ed.). Lawrence Erlbaum.
9. Boomsma, A. (1982). Robustness of LISREL against small sample sizes in factor analysis models. In K. G. Jöreskog & H. Wold (Eds.), *Systems Under Indirect Observation* (pp. 149–173). North-Holland.
10. Fraenkel, J. R., Wallen, N. E., & Hyun, H. H. (2019). *How to Design and Evaluate Research in Education* (10th ed.). McGraw-Hill.

---

*Department of Statistics, Rajshahi University — Sample size planning for question order bias study.*
