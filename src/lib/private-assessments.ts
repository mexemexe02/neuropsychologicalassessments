/**
 * Draft private-assessment pages.
 * Copy is taken from existing site pages, plus the client's 2026-12-31 fee wording.
 * Timeline stays a placeholder because the site does not state a typical duration.
 */

export const privateAssessmentPlaceholders = {
  timeline: "[PLACEHOLDER: typical timeline for a private assessment]",
} as const;

/** Client wording, 2026-12-31. No dollar amount or fee range. */
export const privateAssessmentFeeNote =
  "The fee is quoted after the free initial call, because it depends on how many tests are needed. An assessment typically includes 10–15 tests, with 8–12 hours of in-person testing.";

export const privateAssessmentAreaNote =
  "The practice is in Tiny, Ontario. People from nearby communities in Simcoe County, including Midland, Penetanguishene, and Barrie, may contact the office. Assessment testing is in person in Tiny. This page does not list other office locations.";

export type PrivateAssessmentFaq = {
  question: string;
  answer: string;
};

export type PrivateAssessmentPage = {
  id: "child-learning" | "adult-adhd" | "memory-concerns";
  path: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  intro: readonly string[];
  whoTitle: string;
  who: readonly string[];
  exploreTitle: string;
  explore: readonly string[];
  helpTitle: string;
  help: readonly string[];
  prepareTitle: string;
  prepare: readonly string[];
  faqs: readonly PrivateAssessmentFaq[];
};

const referralFaq: PrivateAssessmentFaq = {
  question: "Do I need a referral?",
  answer:
    "A physician's referral may not always be required to contact the practice. However, a referral may be requested in certain circumstances or by an insurance provider, school, employer, or other third party. Please contact us to discuss your specific situation.",
};

const diagnosisFaq: PrivateAssessmentFaq = {
  question: "Does an assessment guarantee a diagnosis?",
  answer:
    "No. An assessment determines whether the available information and findings support a particular diagnosis. Sometimes the findings indicate that diagnostic criteria are not met, that additional information is needed, or that another explanation better accounts for the person's concerns.",
};

const lengthFaq: PrivateAssessmentFaq = {
  question: "How long does an assessment take?",
  answer:
    "The length of the assessment depends on the referral question, the individual's developmental stage, the complexity of the concerns, and the amount of testing required. The expected process, appointments, fees, and timeline will be discussed before the assessment begins.",
};

export const privateAssessmentPages: readonly PrivateAssessmentPage[] = [
  {
    id: "child-learning",
    path: "/assessments/child-learning",
    navLabel: "Children's learning",
    metaTitle: "Children's Learning Assessment",
    metaDescription:
      "Private neuropsychological assessment for children's learning and academic concerns in Tiny, Ontario. Built from the practice's existing assessment information.",
    eyebrow: "Private assessment",
    title: "Children's learning and learning-disability assessment",
    lead: "An assessment may be considered when a child or adolescent experiences persistent difficulties with learning, attention, behaviour, development, emotional regulation, memory, or everyday functioning.",
    intro: [
      "A neuropsychological assessment provides an in-depth understanding of cognitive, emotional, behavioural, and everyday functioning.",
      "Persistent challenges involving reading, writing, mathematics, comprehension, studying, or retaining newly learned information may be a reason to seek assessment.",
      "A specific learning disorder may affect reading, written expression, mathematics, or a combination of academic skills. Difficulties are not explained simply by low effort. Assessment examines academic achievement alongside cognitive processes, educational opportunities, developmental history, language, attention, and emotional factors.",
    ],
    whoTitle: "Who this page is for",
    who: [
      "We provide neuropsychological assessment services for children, adolescents, adults, and older adults.",
      "Assessments are individualized according to the person's developmental stage, referral questions, circumstances, and clinical needs.",
      "Information may be gathered from parents or caregivers, educators, healthcare providers, and available school or medical records.",
      "For children and adolescents, parent or caregiver involvement is generally an important part of the process.",
    ],
    exploreTitle: "What an assessment may explore",
    explore: [
      "Attention and concentration",
      "Learning and memory",
      "Language and communication",
      "Academic skills",
      "Planning and organization",
      "Emotional and behavioural functioning",
      "Adaptive and everyday living skills",
    ],
    helpTitle: "How an assessment may help",
    help: [
      "Identify cognitive and academic strengths",
      "Clarify areas that require support",
      "Explore whether diagnostic criteria are met",
      "Identify strategies that align with the individual's learning and processing style",
      "Support requests for appropriate accommodations",
      "Recommendations may help families and schools better understand the child's needs and identify appropriate educational or developmental supports.",
    ],
    prepareTitle: "Preparing a child or adolescent",
    prepare: [
      "Use simple and reassuring language. Explain that the appointment will involve different activities that help the clinician understand how the child learns and solves problems.",
      "Avoid describing the assessment as an examination that must be passed.",
      "Bring previous assessment reports, school records, report cards, individualized education plans, or medical records when requested.",
      "Share information about sensory needs, anxiety, communication preferences, or behavioural supports before the appointment.",
    ],
    faqs: [
      referralFaq,
      diagnosisFaq,
      {
        question: "Can family members participate?",
        answer:
          "For children and adolescents, parent or caregiver involvement is generally an important part of the process. For adults, a family member or other knowledgeable person may sometimes contribute information with the individual's consent.",
      },
      {
        question: "Can accommodations be recommended?",
        answer:
          "When supported by the findings, the report may include recommendations for academic, workplace, or everyday accommodations. The final decision about whether accommodations are approved is made by the school, employer, licensing body, government program, or other receiving organization.",
      },
    ],
  },
  {
    id: "adult-adhd",
    path: "/assessments/adult-adhd",
    navLabel: "Adult ADHD",
    metaTitle: "Adult ADHD Assessment",
    metaDescription:
      "Private neuropsychological assessment for adults with questions about ADHD, attention, and executive functioning. Practice in Tiny, Ontario.",
    eyebrow: "Private assessment",
    title: "Adult ADHD assessment",
    lead: "Adults may seek assessment because of longstanding concerns, changing responsibilities, workplace difficulties, questions about ADHD or learning differences, mental health concerns, medical conditions, or a desire for greater self-understanding.",
    intro: [
      "ADHD is associated with persistent differences in attention regulation, impulse control, activity level, organization, time management, and executive functioning. Presentation can vary across people and across the lifespan.",
      "Assessment considers developmental history, functioning in more than one setting, emotional wellbeing, sleep, medical factors, and other conditions that may produce similar symptoms.",
      "A need to better understand whether an individual's difficulties may be associated with ADHD, a learning disorder, an intellectual or developmental condition, a neurocognitive disorder, or another psychological or neurological concern is one reason people seek diagnostic clarification.",
    ],
    whoTitle: "Who this page is for",
    who: [
      "Adults may seek assessment because of questions about ADHD or learning differences.",
      "Difficulties with concentration, organization, planning, task completion, time management, impulsivity, or managing multiple responsibilities may also prompt an assessment.",
      "Assessment findings may support treatment planning, workplace or educational accommodations, and strategies for daily functioning.",
    ],
    exploreTitle: "What an assessment may explore",
    explore: [
      "Attention and concentration",
      "Planning and organization",
      "Processing speed",
      "Reasoning and problem-solving",
      "Learning and memory",
      "Emotional and behavioural functioning",
      "Executive functions that support planning, organization, initiation, inhibition, flexible thinking, working memory, self-monitoring, and goal-directed behaviour",
    ],
    helpTitle: "How an assessment may help",
    help: [
      "Identify cognitive and academic strengths",
      "Clarify areas that require support",
      "Explore whether diagnostic criteria are met",
      "Distinguish between conditions with overlapping symptoms",
      "Understand how emotional, developmental, medical, and environmental factors may affect functioning",
      "Support requests for appropriate accommodations",
    ],
    prepareTitle: "Preparing for the assessment",
    prepare: [
      "Bring a list of current medications and relevant medical information.",
      "Bring previous assessment reports, school records, report cards, individualized education plans, or medical records when requested.",
      "Testing is intended to understand how you function. You do not need to study, and you are not expected to perform perfectly.",
      "Please contact the practice for information about assessment fees and related services.",
    ],
    faqs: [
      referralFaq,
      diagnosisFaq,
      lengthFaq,
      {
        question: "Can accommodations be recommended?",
        answer:
          "When supported by the findings, the report may include recommendations for academic, workplace, or everyday accommodations. The final decision about whether accommodations are approved is made by the school, employer, licensing body, government program, or other receiving organization.",
      },
    ],
  },
  {
    id: "memory-concerns",
    path: "/assessments/memory-concerns",
    navLabel: "Memory concerns",
    metaTitle: "Memory Concerns Assessment",
    metaDescription:
      "Private neuropsychological assessment for memory and cognitive changes in adults and older adults. Practice in Tiny, Ontario.",
    eyebrow: "Private assessment",
    title: "Memory concerns in adults and older adults",
    lead: "Assessment may help clarify changes in memory, attention, language, reasoning, or independent functioning.",
    intro: [
      "Concerns about forgetfulness, confusion, reduced mental efficiency, difficulty finding words, or changes in everyday functioning may be a reason to seek assessment.",
      "Memory concerns can arise for many reasons, including normal aging, stress, anxiety, depression, sleep problems, medications, pain, medical illness, neurological conditions, or neurocognitive disorders.",
      "Neuropsychological assessment can help identify the pattern of strengths and weaknesses and determine whether further medical investigation or support may be appropriate.",
    ],
    whoTitle: "Who this page is for",
    who: [
      "We provide neuropsychological assessment services for children, adolescents, adults, and older adults.",
      "The evaluation considers possible neurological, medical, psychological, developmental, and situational factors.",
      "Findings may help guide healthcare planning, identify appropriate supports, and establish a baseline for future comparison when clinically appropriate.",
      "For adults, a family member or other knowledgeable person may sometimes contribute information with the individual's consent.",
    ],
    exploreTitle: "What an assessment may explore",
    explore: [
      "Learning and memory",
      "Attention and concentration",
      "Language and communication",
      "Reasoning and problem-solving",
      "Adaptive and everyday living skills",
      "Emotional and behavioural functioning",
    ],
    helpTitle: "How an assessment may help",
    help: [
      "Identify cognitive and academic strengths",
      "Clarify areas that require support",
      "Understand how emotional, developmental, medical, and environmental factors may affect functioning",
      "Guide educational, vocational, psychological, or medical planning",
      "Establish a baseline for future comparison when clinically appropriate",
    ],
    prepareTitle: "Preparing for the assessment",
    prepare: [
      "Bring glasses, hearing aids, mobility supports, or other items you normally use.",
      "Bring a list of current medications and relevant medical information.",
      "Bring previous assessment reports or medical records when requested.",
      "Let the practice know in advance about language, accessibility, sensory, mobility, or communication needs.",
    ],
    faqs: [
      referralFaq,
      lengthFaq,
      {
        question: "Can family members participate?",
        answer:
          "For children and adolescents, parent or caregiver involvement is generally an important part of the process. For adults, a family member or other knowledgeable person may sometimes contribute information with the individual's consent.",
      },
      {
        question: "Will the assessment be confidential?",
        answer:
          "Assessment information is handled in accordance with applicable professional, ethical, and privacy requirements. Before services begin, the limits of confidentiality and any circumstances involving third-party referrals will be explained.",
      },
    ],
  },
];

export function privateAssessmentById(
  id: PrivateAssessmentPage["id"],
): PrivateAssessmentPage {
  const page = privateAssessmentPages.find((item) => item.id === id);
  if (!page) {
    throw new Error(`Unknown private assessment page: ${id}`);
  }
  return page;
}
