// Define the interfaces for our data structure
export interface Header {
  department: string;
  confidentialityNote: string;
  title: string;
}

export interface DemographicsQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface FinancialAnxietyQuestion {
  id: string;
  questionEn: string;
  questionBn: string;
  reverse?: boolean;
  attentionCheck?: boolean;
}

export interface PerceivedStressQuestion {
  id: string;
  questionEn: string;
  questionBn: string;
  reverse?: boolean;
}

export interface DemographicsSection {
  sectionTitle: string;
  instructions: string;
  questions: DemographicsQuestion[];
}

export interface FinancialAnxietySection {
  sectionTitle: string;
  instructions: string;
  sourceReference: string;
  scale: {
    min: number;
    max: number;
    minLabel: string;
    maxLabel: string;
  };
  questions: FinancialAnxietyQuestion[];
}

export interface PerceivedStressSection {
  sectionTitle: string;
  instructions: string;
  scale: Record<string, string>;
  questions: PerceivedStressQuestion[];
}

export interface StudentInfoField {
  label: string;
  labelBn?: string;
  optional?: boolean;
  type?: "text" | "number" | "email";
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}

export interface QuestionnaireData {
  header: Header;
  studentInformation: StudentInfoField[];
  surveySections: [
    DemographicsSection,
    FinancialAnxietySection,
    PerceivedStressSection,
  ];
}

// Export the strongly-typed constant containing the data
export const questionnaireData: QuestionnaireData = {
  header: {
    department: "Department of Statistics, Rajshahi University",
    confidentialityNote:
      "The information you provide will be kept completely confidential and will only be used for research purposes",
    title: "Study on Financial Anxiety and Stress Among University Students",
  },

  // ── Student information fields (shown on the pre-survey info form) ──────────
  studentInformation: [
    {
      label: "Name",
      labelBn: "নাম",
      optional: true,
      type: "text",
      validation: {
        pattern: "^[a-zA-Z\\s.]+$",
        message: "Name should only contain letters and spaces",
      },
    },
    {
      label: "Permanent Address",
      labelBn: "স্থায়ী ঠিকানা",
      optional: true,
      type: "text",
    },
    {
      label: "Age",
      labelBn: "বয়স",
      type: "number",
      validation: {
        min: 16,
        max: 50,
        message: "Age must be between 16 and 50",
      },
    },
    {
      label: "Department",
      labelBn: "বিভাগ",
      type: "text",
    },
    {
      label: "Session",
      labelBn: "সেশন",
      type: "text",
    },
  ],

  surveySections: [
    // ── Section 0: Demographics ───────────────────────────────────────────────
    {
      sectionTitle: "Demographics",
      instructions: "Please tick the appropriate box",
      questions: [
        // ── Personal ──────────────────────────────────────────────────────────
        {
          id: "1",
          question: "What is your gender?",
          options: ["Male", "Female"],
        },
        {
          id: "2",
          question: "Your residence type:",
          options: ["University Hall", "Mess", "Family home", "Other"],
        },
        {
          id: "3",
          question: "Approximate monthly family income (BDT)",
          options: [
            "Less than 15,000",
            "15,001 - 25,000",
            "25,001 - 35,000",
            "35,001 - 45,000",
            "More than 45,000",
            "Prefer not to say",
          ],
        },
        {
          id: "4",
          question:
            "Do you have any part-time job, tuition, or other income source?",
          options: ["Yes", "No"],
        },
        {
          id: "5",
          question: "Current CGPA range (including all year/semester)",
          options: [
            "Below 2.50",
            "2.50 - 2.99",
            "3.00 - 3.49",
            "3.50 - 4.00",
            "Prefer not to say",
          ],
        },

        // ── Family size ───────────────────────────────────────────────────────
        {
          id: "6",
          question: "Number of family members (including yourself)",
          options: ["2 - 3", "4 - 5", "6 - 7", "8 or more"],
        },

        // ── Parental education and occupation ─────────────────────────────────
        {
          id: "7",
          question: "Father's educational qualification",
          options: [
            "No formal education",
            "Primary",
            "SSC",
            "HSC",
            "Graduation",
            "Prefer not to say",
          ],
        },
        {
          id: "8",
          question: "Mother's educational qualification",
          options: [
            "No formal education",
            "Primary",
            "SSC",
            "HSC",
            "Graduation",
            "Prefer not to say",
          ],
        },

        {
          id: "9",
          question: "Father's occupation",
          options: [
            "Agriculture",
            "Business",
            "Government service",
            "Private service",
            "Self-employed",
            "Day labour",
            "Retired",
            "Other",
            "Prefer not to say",
          ],
        },
        {
          id: "10",
          question: "Mother's occupation",
          options: [
            "Housewife",
            "Agriculture",
            "Business",
            "Government service",
            "Private service",
            "Self-employed",
            "Other",
            "Prefer not to say",
          ],
        },
      ],
    },

    // ── Section 1: Financial Anxiety ──────────────────────────────────────────
    {
      sectionTitle: "Financial Anxiety",
      instructions:
        "Please rate each statement on a scale of 1 to 7 (1 = Never and 7 = Always).",
      sourceReference:
        "Adapted from the Financial Anxiety Scale (FAS): Archuleta, K. L., Dale, A., & Spann, S. M. (2013). College students and financial distress: Exploring debt, financial satisfaction, and financial anxiety. Journal of Financial Counseling and Planning, 24(2), 50-62. (Seven-item, 1-7 format retained; two original items verbatim, five substituted — see project.md Appendix A.)",
      scale: {
        min: 1,
        max: 7,
        minLabel: "Never",
        maxLabel: "Always",
      },
      questions: [
        {
          id: "01",
          questionEn: "I feel anxious about my financial situation.",
          questionBn: "আমি আমার আর্থিক পরিস্থিতি নিয়ে উদ্বিগ্ন অনুভব করি।",
        },
        {
          id: "02",
          questionEn:
            "I have difficulty sleeping because of my financial situation.",
          questionBn: "আমার আর্থিক পরিস্থিতির কারণে আমার ঘুমাতে কষ্ট হয়।",
        },
        {
          id: "03",
          questionEn: "I feel overwhelmed by my debts.",
          questionBn: "আমি আমার ঋণের চাপে দিশেহারা বোধ করছি।",
        },
        {
          id: "04",
          questionEn: "I feel guilty about my spending.",
          questionBn: "আমার খরচ নিয়ে আমি অপরাধবোধ অনুভব করি।",
        },
        {
          id: "05",
          questionEn: "I feel worried about my financial future.",
          questionBn: "আমি আমার আর্থিক ভবিষ্যৎ নিয়ে চিন্তিত অনুভব করি।",
        },
        {
          id: "06",
          questionEn: "I feel tense when thinking about money.",
          questionBn: "অর্থের কথা ভাবলে আমি অস্থিরতা অনুভব করি।",
        },
        {
          id: "07",
          questionEn: "I feel insecure about my finances.",
          questionBn: "আমি আমার আর্থিক বিষয়ে নিরাপত্তাহীনতা অনুভব করি।",
        },
        {
          id: "AC",
          questionEn: "Attention check: Please select 4 for this question.",
          questionBn:
            "মনোযোগ পরীক্ষা: এই প্রশ্নের জন্য অনুগ্রহ করে 4 নির্বাচন করুন।",
          attentionCheck: true,
        },
      ],
    },

    // ── Section 2: Perceived Stress (PSS-10) ──────────────────────────────────
    {
      sectionTitle: "Perceived Stress (PSS10)",
      instructions:
        "The following questions ask about your feelings and thoughts during the last month. Please indicate how often you felt this way (0-4 scale): 0 = Never, 1 = Almost Never, 2 = Sometimes, 3 = Fairly Often, 4 = Very Often",
      scale: {
        "0": "Never",
        "1": "Almost Never",
        "2": "Sometimes",
        "3": "Fairly Often",
        "4": "Very Often",
      },
      questions: [
        {
          id: "01",
          questionEn:
            "In the last month, how often have you been upset because of something that happened unexpectedly?",
          questionBn:
            "গত এক মাসে অনাকাঙ্ক্ষিত কোন ঘটনার জন্য আপনি কতটুকু বিপর্যস্ত ছিলেন?",
        },
        {
          id: "02",
          questionEn:
            "In the last month, how often have you felt that you were unable to control the important things in your life?",
          questionBn:
            "গত এক মাসে আপনি কতটুকু অনুভব করতে পেরেছিলেন যে আপনার জীবনের গুরুত্বপূর্ণ ঘটনাগুলো আপনি নিয়ন্ত্রন করতে পারছেন না",
        },
        {
          id: "03",
          questionEn:
            'In the last month, how often have you felt nervous and "stressed"?',
          questionBn:
            "গত এক মাসে আপনি কতটুকু ঘাবড়ে যাওয়া এবং চাপ অনুভব করেছিলেন?",
        },
        {
          id: "04",
          questionEn:
            "In the last month, how often have you felt confident about your ability to handle your personal problems?",
          questionBn:
            "গত এক মাসে আপনার ব্যক্তিগত সমস্যাগুলো নিয়ন্ত্রনের ক্ষেত্রে আপনি কতটুকু আত্মবিশ্বাসী ছিলেন?",
          reverse: true,
        },
        {
          id: "05",
          questionEn:
            "In the last month, how often have you felt that things were going your way?",
          questionBn:
            "গত এক মাসে আপনি কতটুকু অনুভব করেছিলেন যে, চলমান ঘটনাগুলো আপনার অনুকুলে যাচ্ছে?",
          reverse: true,
        },
        {
          id: "06",
          questionEn:
            "In the last month, how often have you found that you could not cope with all the things that you had to do?",
          questionBn:
            "গত এক মাসে আপনি কতটুকু অনুভব করেছিলেন যে, আপনার যা করনীয় তা আপনি করতে পারেননি?",
        },
        {
          id: "07",
          questionEn:
            "In the last month, how often you have been able to control irritations in your life?",
          questionBn:
            "গত এক মাসে আপনার জীবনের বিরক্তি/তিক্ততা কতটুকু নিয়ন্ত্রন করতে পেরেছিলেন?",
          reverse: true,
        },
        {
          id: "08",
          questionEn:
            "In the last month, how often have you felt that you were on top of things?",
          questionBn:
            "গত এক মাসে আপনি কতটুকু অনুভব করেছিলেন যে, আপনি সবকিছুর উর্ধ্বে? (আপনার প্রাধান্য বেশী)",
          reverse: true,
        },
        {
          id: "09",
          questionEn:
            "In the last month, how often have you been angered because of things that were outside of your control?",
          questionBn:
            "গত এক মাসে নিয়ন্ত্রনের বাহিরে যাওয়া কোন ঘটনার জন্য আপনি কতটুকু ক্রোধান্বিত হয়েছিলেন?",
        },
        {
          id: "10",
          questionEn:
            "In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?",
          questionBn:
            "গত এক মাসে আপনি কতটুকু অনুভব করেছিলেন যে, জীবনের জটিলতাগুলো এতই বড় যে আপনি তা অতিক্রম করতে পারবেন না?",
        },
      ],
    },
  ],
};
