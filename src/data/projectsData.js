/*
 * Projects listed on the /projects research page, newest first.
 * `name` is the short label (and, slugified, the card's URL id). A project
 * backed by a paper sets `publicationId` (an id in publicationsData.js) and
 * inherits that paper's topics; one with no paper sets its own `topics` (ids
 * from researchTopics.js). `page` is the path of its static page under
 * public/, and `headline` copies that page's <h1>; without them the card
 * shows `title` and its `links` only.
 */
const projectsData = [
  {
    id: 10,
    name: "DyCon",
    page: "/neurips26-dycon/",
    headline:
      "Personalizing mental health prediction as people change — without retraining the model",
    publicationId: 10,
    title: "DyCon: Dynamic Context Modeling (NeurIPS 2026)",
    description:
      "DyCon is a dual-loop framework for longitudinal mental health monitoring that personalizes by building and evolving a natural-language personal context for each user, without updating any model parameters. A momentary refinement loop restructures the context within each session using sparse EMA self-reports to handle inter-subject heterogeneity, and a longitudinal update loop carries refined context across sessions to track intra-subject behavioral drift. Offline experiments on GLOBEM, PMData, StudentLife, and LifeSnaps show its largest benefits when users' self-reported states change substantially.",
    role: "Second Author",
    keywords: ["LLM", "Mental Health", "User Modeling", "Mobile Sensing"],
    status: "completed",
    links: [
      {
        url: "https://taehyungnoh.com/neurips26-dycon/",
        text: "Project Page",
      },
      {
        url: "https://github.com/seun9wanjin/DyCon",
        text: "Code",
      },
    ],
  },
  {
    id: 9,
    name: "PALETTE",
    page: "/cikm26-palette/",
    headline:
      "Language models can match a user's preferences without understanding the values behind them",
    publicationId: 9,
    title: "PALETTE: Value-Based User Understanding (CIKM 2026)",
    description:
      "PALETTE is a theory-driven benchmark, grounded in Schwartz's Theory of Basic Human Values, that evaluates whether LLMs can infer a user's latent values from behavioral cues and transfer that understanding to entirely new contexts. Spanning 25,200 dialogues across 400 personas and two tasks (Dialogue-Based Understanding and New-Context Application), it decouples surface-level preference matching from genuine value-based user understanding, revealing that LLMs often produce contextually appropriate responses without truly grasping the values driving them.",
    role: "First Author",
    keywords: ["LLM", "Personalization", "Benchmark"],
    status: "completed",
    links: [
      {
        url: "https://taehyungnoh.com/cikm26-palette/",
        text: "Project Page",
      },
    ],
  },
  {
    id: 8,
    name: "LLM Deception",
    page: "/chi26-deception/",
    headline:
      "How deceptive arguments written by LLMs change people's minds",
    publicationId: 8,
    title: "LLM Deceptive Persuasion (CHI 2026)",
    description:
      "This project investigates whether Large Language Models can persuade humans using deceptive strategies. We develop a taxonomy of deceptive persuasion strategies and conduct a large-scale empirical study to analyze how LLMs leverage these strategies in persuasive interactions, providing insights into AI safety and human-AI trust.",
    role: "Co-Author",
    keywords: ["LLM", "Persuasion", "AI Safety", "HCI"],
    image: "/images/projects/llm_deception.png",
    status: "completed",
    links: [
      {
        url: "https://astlyi.s3.ap-northeast-2.amazonaws.com/2026/2026_CHI_Can_LLMs_Persuade_Humans_with_Deception.pdf",
        text: "Paper",
      },
      {
        url: "https://taehyungnoh.com/chi26-deception/",
        text: "Project Page",
      },
    ],
  },
  {
    id: 1,
    name: "HILIPS",
    publicationId: 12,
    title:
      "HILIPS: A human-in-the-loop image labeling pipeline for visual-semantic ambiguity",
    description:
      "HILIPS is an open-source web platform for labeling industrial images whose objects look alike but mean different things. A multimodal LLM and SAM2 create the first labels, a lightweight YOLO model learns from the reviewed labels, and people then check only the detections the model is unsure about. In a study with 10 participants, workload and labeling time fell as automation increased.",
    role: "First Author",
    keywords: ["Human-in-the-Loop", "Image Labeling", "Multimodal LLM"],
    image: "/images/projects/keti_platform.png",
    status: "completed",
    links: [
      {
        url: "https://doi.org/10.1016/j.softx.2026.103173",
        text: "Paper",
      },
      {
        url: "https://github.com/yestaehyung/HILIPS",
        text: "Code",
      },
    ],
  },
  {
    id: 2,
    name: "TRIPLE (AAAI)",
    page: "/aaai26-triple/",
    headline:
      "Modeling users' habits and intentions separately makes LLM personalization more accurate and easier to explain",
    publicationId: 1,
    title: "TRIPLE (AAAI)",
    description:
      "TRIPLE (Theory-guided Reasoning for Intent and habIt Profiling with LLMs for pErsonalization) is a novel framework that integrates dual-process theory and the Theory of Planned Behavior (TPB) into LLM-based user modeling. It constructs both habitual and intentional behavior profiles, then generates behavioral rationale that explains the interaction between these processes to predict user behavior.",
    role: "First Author",
    keywords: ["LLM", "Personalization", "Psychology"],
    image: "/images/projects/aaai_framework.png",
    status: "completed",
    links: [
      {
        url: "https://taehyungnoh.com/aaai26-triple/",
        text: "Project Page",
      },
      {
        url: "https://youtu.be/96bo422tDp4",
        text: "Video",
      },
    ],
  },
  {
    id: 3,
    name: "TRIPLE (CIKM)",
    page: "/cikm25-triple/",
    headline:
      "Grounding LLM user profiles in the Theory of Planned Behavior improves personalization",
    publicationId: 2,
    title: "TRIPLE (CIKM)",
    description:
      "TRIPLE is a profiling technology that combines the Theory of Planned Behavior (TPB) with Large Language Models (LLMs). It uses LLMs to understand a user's psychological motivations and refines their profile by comparing predictions with actual behavior, dramatically improving personalization services.",
    role: "First Author",
    keywords: ["LLM", "Personalization", "Psychology"],
    image: "/images/projects/triple_overall.jpg",
    status: "completed",
    links: [
      {
        url: "https://taehyungnoh.com/cikm25-triple/",
        text: "Project Page",
      },
      {
        url: "https://youtu.be/QW6qo4MOeL0",
        text: "Video",
      },
    ],
  },
  {
    id: 4,
    name: "LLM Attacks",
    page: "/tta25-llm-attacks/",
    headline:
      "Successful attacks on language models mostly used plain questions and requests",
    publicationId: 4,
    title: "LLM 유해성 공격 전략에 대한 실증적 분석",
    description:
      "This project analyzes real-world LLM vulnerabilities using attack data from the 2023 DEF CON 31 Generative AI Red Teaming Challenge. We preprocess and relabel the dataset to identify which target categories are most susceptible to harmful-content attacks and what prompt strategies attackers commonly use.",
    role: "Project Leader",
    keywords: ["LLM", "Bias", "Attack"],
    image: "/images/projects/llm_attack.png",
    status: "completed",
    links: [
      {
        url: "https://astlyi.s3.ap-northeast-2.amazonaws.com/2025/TTA_LLM+%E1%84%8B%E1%85%B2%E1%84%92%E1%85%A2%E1%84%89%E1%85%A5%E1%86%BC+%E1%84%80%E1%85%A9%E1%86%BC%E1%84%80%E1%85%A7%E1%86%A8+%E1%84%8C%E1%85%A5%E1%86%AB%E1%84%85%E1%85%A3%E1%86%A8%E1%84%8B%E1%85%A6+%E1%84%83%E1%85%A2%E1%84%92%E1%85%A1%E1%86%AB+%E1%84%89%E1%85%B5%E1%86%AF%E1%84%8C%E1%85%B3%E1%86%BC%E1%84%8C%E1%85%A5%E1%86%A8+%E1%84%87%E1%85%AE%E1%86%AB%E1%84%89%E1%85%A5%E1%86%A8.pdf",
        text: "Report",
      },
      {
        url: "https://taehyungnoh.com/tta25-llm-attacks/",
        text: "Project Page",
      },
      {
        url: "https://huggingface.co/datasets/TTA01/redteaming-attack-type",
        text: "Dataset",
      },
    ],
  },
  {
    id: 5,
    name: "PADO",
    page: "/coling25-pado/",
    headline:
      "Detecting personality traits in text by comparing two opposing AI agents",
    publicationId: 5,
    title: "Multi-Agent Personality Detection System (PADO 🌊)",
    description:
      "PADO is a multi-agent system that detects personality traits (OCEAN) from user-generated text. Multiple specialized agents collaborate to perform more accurate personality analysis, with each agent focusing on specific personality dimensions.",
    role: "Second Author",
    keywords: ["Multi-Agent", "Personality Detection", "OCEAN"],
    image: "/images/projects/pado.png",
    status: "completed",
    links: [
      {
        url: "https://aclanthology.org/2025.coling-main.382/",
        text: "Paper",
      },
      {
        url: "https://taehyungnoh.com/coling25-pado/",
        text: "Project Page",
      },
    ],
  },
  {
    id: 6,
    name: "Fashion-FINE",
    page: "/eccv24-fashion-fine/",
    headline:
      "Finding the right garment among near-identical ones by keeping its small details",
    publicationId: 6,
    title: "Fashion-FINE",
    description:
      "Fashion-FINE is a Vision-Language Pre-training model for fine-grained fashion retrieval. It introduces three key innovations: a modality-agnostic adapter for learning integrated representations from global and local features, hard negative mining with focal loss for better cross-modal alignment, and comprehensive cross-modal alignment to extract multi-level fashion information.",
    role: "Third Author",
    keywords: ["Retrieval", "Fashion"],
    image: "/images/projects/fashion_fine.png",
    status: "completed",
    links: [
      {
        url: "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/10886.pdf",
        text: "Paper",
      },
      {
        url: "https://taehyungnoh.com/eccv24-fashion-fine/",
        text: "Project Page",
      },
      {
        url: "https://github.com/seun9wanjin/Fashion-FINE",
        text: "Code",
      },
    ],
  },
  {
    id: 7,
    name: "MOS",
    page: "/chi23-mos/",
    headline:
      "Fashion experts and non-experts want different recommendations",
    publicationId: 7,
    title: "My Own Style (MOS)",
    description:
      "Recommender systems widely support user decision-making, yet users differ in how they understand and evaluate algorithmic results. This study investigates how domain expertise shapes user perception and satisfaction with fashion-recommendation outcomes.",
    role: "First Author",
    keywords: ["Fashion"],
    image: "/images/projects/recommendation_examples.png",
    status: "completed",
    links: [
      {
        url: "https://taehyungnoh.com/chi23-mos/",
        text: "Project Page",
      },
    ],
  },
];

export default projectsData;
