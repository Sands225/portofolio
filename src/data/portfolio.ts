export type ProjectCategory = 'GEN AI/RAG' | 'Computer Vision' | 'NLP/ML' | 'Full-Stack';

export interface ProjectEvaluation {
  metric: string;
  dataset: string;
  split: string;
  baseline: string;
}

export interface ProjectLink {
  label: 'Repository' | 'Live Demo' | 'Write-up';
  href: string;
}

export interface Project {
  slug: string;
  orderIndex?: string;
  imagePath?: string;
  imageAlt?: string;
  title: string;
  featured: boolean;
  category: ProjectCategory;
  year: string;
  tagline: string;
  metricValue: string;
  metricContext: string;
  summary: string;
  caseStudy: {
    problem: string;
    role: string;
    architectureAndTradeoffs: string[];
    evaluation: ProjectEvaluation;
    limitations: string[];
  };
  stack: string[];
  links: ProjectLink[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  organization: string;
  period: string;
  kind: 'role' | 'recognition';
  summary: string;
}

export interface StackGroup {
  id: string;
  label: string;
  workflow: string;
  items: string[];
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'kaggle' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export const PORTFOLIO_SITE = {
  fullName: 'I Made Sandika Wijaya',
  displayFirst: 'SANDIKA',
  displayLast: 'WIJAYA',
  shortName: 'Sandi',
  roleTitle: 'Data Science & AI Engineer',
  roleTopLines: ['DATA SCIENCE', 'AI ENGINEER'] as const,
  subHeadline:
    'IT undergraduate at Universitas Udayana with a growing interest in Machine Learning, Data Science, and AI. Currently exploring Computer Vision, NLP, and building practical projects along the way.',
  manifestoQuote:
    "Yesterday is history, tomorrow is a mystery, today is a gift—that's why it's called the present.",
  manifestoAuthor: 'Anonymous',
  availability: {
    badge: 'OPEN FOR DATA ENGINEERING AND AI/ML INTERNSHIP',
  },
  email: 'sandikakadek2018@gmail.com',
  // [DUMMY] Replace with hosted resume PDF URL
  resumeUrl: '#contact',
  location: 'Bali, Indonesia',
  copyrightYear: '2026',
  portraitPath: '/projects/self-photo.png',
  seo: {
    defaultTitle: 'I Made Sandika Wijaya — Data Science & AI Engineer',
    defaultDescription:
      'Evidence-first Data Science & AI Engineering portfolio of I Made Sandika Wijaya (Sandi): agentic financial RAG, IndoBERT NLP classification, computer vision pipelines, and full-stack systems.',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/sands225',
      href: 'https://github.com/sands225',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/imadesandikawijaya',
      href: 'https://linkedin.com/in/imadesandikawijaya',
    },
    {
      id: 'kaggle',
      label: 'Kaggle',
      handle: 'kaggle.com/imadesandikawijaya',
      href: 'https://kaggle.com/imadesandikawijaya',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@sandikawijaya129',
      href: 'https://instagram.com/sandikawijaya129',
    },
  ] as SocialLink[],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'B.Sc. in Information Technology',
    institution: 'Universitas Udayana',
    // [DUMMY] Confirm enrollment start year before launch
    period: '2024 - Present',
  }
];

export const PROJECTS: Project[] = [
  {
    slug: 'finsight-rag',
    orderIndex: '01',
    imagePath: '/projects/finsight.png',
    imageAlt: 'FinSight agentic financial RAG web interface',
    title: 'FinSight RAG',
    featured: true,
    category: 'GEN AI/RAG',
    year: '2026',
    tagline: 'Agentic financial RAG on IDX XBRL reports',
    metricValue: '100% Hit@K',
    // [DUMMY] Confirm K=5 and query count before launch
    metricContext: 'K=5 · 50 hand-written queries',
    summary:
      'Structured retrieval and reasoning pipeline built for Indonesian Stock Exchange (IDX) XBRL financial filings, pairing deterministic taxonomy filtering with semantic retrieval.',
    caseStudy: {
      problem:
        'Publicly listed Indonesian companies publish standardized XBRL filings on IDX, yet financial analysts still spend hours reconciling multi-period balance sheets and footnotes. Naive chunk-based RAG splits tables across boundaries and retrieves numbers from the wrong fiscal period or entity.',
      role:
        'Lead AI Engineer. Designed the XBRL ingestion schema, implemented the LangChain agentic router and ChromaDB vector store, and authored the 50-query retrieval benchmark.',
      architectureAndTradeoffs: [
        'Parsed XBRL instance documents into typed financial facts and hierarchical footnote chunks rather than flat PDF text extraction, eliminating OCR and table-splitting errors at the cost of issuer-specific schema normalization.',
        'Introduced an agentic routing step that extracts ticker, statement type, and fiscal period before vector search. This adds ~180 ms per query compared to single-shot dense retrieval, but prevents cross-year context contamination.',
        'Kept ChromaDB as a local embedded store during prototyping for fast iteration and reproducibility instead of introducing a managed vector cluster prematurely.',
      ],
      evaluation: {
        // [DUMMY] Replace split/baseline details with verified benchmark logs before launch
        metric: '100% Hit@5 retrieval accuracy',
        dataset: 'IDX XBRL quarterly and annual financial reports',
        split: '50 hand-written multi-statement analyst queries',
        baseline: 'Fixed-size chunk RAG without period metadata filtering (~74% Hit@5)',
      },
      limitations: [
        'Current evaluation relies on 50 hand-written queries; broader adversarial testing across smaller-cap issuers with custom XBRL taxonomy extensions is still needed.',
        'Disclosures attached only as narrative PDFs outside the XBRL schema are not yet covered by the structured parser.',
      ],
    },
    stack: ['Python', 'LangChain', 'ChromaDB', 'FastAPI', 'XBRL'],
    links: [
      { label: 'Live Demo', href: 'https://finsight.sandikawijaya.my.id' },
      // [DUMMY] Replace with specific FinSight GitHub repo URL
      { label: 'Repository', href: 'https://github.com/sands225' },
    ],
  },
  {
    slug: 'indobert-news-classifier',
    orderIndex: '02',
    // [DUMMY] Replace with real IndoBERT plot/screenshot in public/projects/indobert.jpg
    imagePath: '/projects/indobert.jpg',
    imageAlt: 'IndoBERT financial news classification evaluation preview',
    title: 'IndoBERT News Classifier',
    featured: true,
    category: 'NLP/ML',
    year: '2026',
    tagline: 'TextCNN, BiGRU, and IndoBERT benchmark on 3,070 IDX Channel articles',
    metricValue: '91.12% test F1',
    metricContext: '4 categories · 8-Layer Frozen IndoBERT',
    summary:
      'Benchmarked TextCNN, BiGRU, and IndoBERT (Full FT vs. 8-Layer Frozen) across 4 IDX Channel news categories, achieving a 91.12% test F1-score with Frozen IndoBERT on 3,070 cleaned articles.',
    caseStudy: {
      problem:
        'Indonesian financial news articles share overlapping market vocabulary across categories, making it unclear whether lightweight sequence models suffice or if pretrained transformer encoders justify their compute cost.',
      role:
        'ML Engineer. Cleaned and deduplicated 3,070 IDX Channel articles across 4 categories, built the PyTorch training and evaluation suite, and compared TextCNN, BiGRU, Full Fine-Tuned IndoBERT, and 8-Layer Frozen IndoBERT.',
      architectureAndTradeoffs: [
        'Freezing the first 8 transformer layers of IndoBERT outperformed full fine-tuning on the 3,070-article dataset, reducing overfitting and training time while preserving Indonesian domain representations.',
        'Included TextCNN and BiGRU as lightweight baselines to verify that transformer gains were worth the higher inference footprint.',
        'Truncated long articles to headline and lead paragraphs where category signals are most concentrated.',
      ],
      evaluation: {
        metric: '91.12% test F1-score (8-Layer Frozen IndoBERT)',
        dataset: '3,070 cleaned IDX Channel news articles across 4 categories',
        split: 'Stratified train / validation / hold-out test split',
        baseline: 'TextCNN, BiGRU, and Full Fine-Tuned IndoBERT under identical splits',
      },
      limitations: [
        'Trained exclusively on IDX Channel editorial style; generalization to other Indonesian news outlets requires out-of-domain evaluation.',
        'Articles bridging two financial topics (e.g., macro policy affecting banking stocks) remain the main source of category confusion.',
      ],
    },
    stack: ['PyTorch', 'IndoBERT', 'scikit-learn', 'Python'],
    links: [
      // [DUMMY] Replace with specific IndoBERT GitHub repo URL
      { label: 'Repository', href: 'https://github.com/sands225' },
    ],
  },
  {
    slug: 'sisir-barber',
    // [DUMMY] Replace with real SISIR Barber screenshot in public/projects/sisir-barber.jpg
    imagePath: '/projects/sisir-barber.jpg',
    imageAlt: 'SISIR Barber web and mobile booking platform preview',
    title: 'SISIR Barber',
    featured: false,
    category: 'Full-Stack',
    year: '2025',
    tagline: 'Hackathon-winning full-stack platform',
    // [DUMMY] Replace with verified measured metric before launch
    metricValue: '< 2 min',
    metricContext: 'Booking to payment flow',
    summary:
      'End-to-end barbershop discovery, real-time slot reservation, and digital checkout platform built under hackathon constraints — winner of Gunadarma Code Week 2.0.',
    caseStudy: {
      problem:
        'Independent barbershops rely on fragmented WhatsApp chats for appointments, causing double bookings during peak hours and long walk-in wait times for customers.',
      role:
        'Full-Stack Engineer. Architected the PostgreSQL scheduling schema, built the booking and payment state machine in Laravel, and integrated responsive booking flows in React.',
      architectureAndTradeoffs: [
        'Implemented Redis-backed temporary slot locks during checkout so two customers cannot reserve the same barber timeslot concurrently, avoiding pessimistic database locks on read-heavy listing pages.',
        'Chose Laravel + React over a microservices split to maximize delivery velocity within the hackathon timeline while keeping API boundaries clean.',
        'Pre-computed available 30-minute windows per barber instead of computing free intervals dynamically on every browse request.',
      ],
      evaluation: {
        // [DUMMY] Replace with verified user-test timings / competition judge feedback
        metric: 'Booking-to-payment completed in under 2 minutes',
        dataset: 'End-to-end timed walkthrough and Gunadarma Code Week 2.0 live judging',
        split: 'Full booking flow across mobile (375px) and desktop viewports',
        baseline: 'Manual chat-based scheduling (~10–15 min round-trip confirmation)',
      },
      limitations: [
        'Payment gateway integration ran in sandbox mode during the competition and requires production webhook hardening and idempotency audits before commercial rollout.',
        'Multi-branch staff shift handoffs and recurring loyalty subscriptions were scoped out of the MVP.',
      ],
    },
    stack: ['React', 'Tailwind CSS', 'Laravel', 'PostgreSQL', 'Redis'],
    links: [
      // [DUMMY] Replace with real repo / live demo URL
      { label: 'Repository', href: 'https://github.com/Sands225' },
      { label: 'Live Demo', href: '#contact' },
    ],
  },
  {
    slug: 'satria-data-2026-vision',
    title: 'Satria Data 2026 Vision Pipeline',
    featured: false,
    category: 'Computer Vision',
    year: '2026',
    tagline: 'End-to-end image classification pipeline for national data science competition',
    metricValue: '96% F1',
    // [DUMMY] Confirm macro F1 & validation split details before launch
    metricContext: 'Macro F1 · validation split',
    summary:
      'Modular PyTorch and timm training pipeline with stratified cross-validation, targeted augmentations, and reproducible experiment tracking built for Satria Data 2026.',
    caseStudy: {
      problem:
        'Competition image datasets combine class imbalance, varied lighting conditions, and subtle inter-class visual cues that cause naive fine-tuning to overfit early.',
      role:
        'Computer Vision Lead. Built the timm backbone benchmarking harness, designed augmentation policies, and tuned post-processing thresholds for macro F1.',
      architectureAndTradeoffs: [
        'Compared ConvNeXt and Swin backbones via timm under identical 5-fold stratified splits rather than jumping straight to heavy ensembles, isolating data-cleaning gains first.',
        'Used cosine annealing with mixed-precision training (AMP) to fit higher input resolutions within single-GPU memory limits.',
      ],
      evaluation: {
        // [DUMMY] Replace with finalized competition split & baseline numbers
        metric: '96% macro F1-score',
        dataset: 'Satria Data 2026 computer vision competition dataset',
        split: 'Stratified validation split',
        baseline: 'Default ResNet-50 transfer learning without augmentation tuning',
      },
      limitations: [
        'Reported score is measured on the local validation split; final private leaderboard robustness depends on test-time distribution shift.',
      ],
    },
    stack: ['PyTorch', 'timm', 'OpenCV', 'scikit-learn'],
    links: [
      { label: 'Repository', href: 'https://github.com/sands225' },
    ],
  },
  {
    slug: 'coral-reef-health-detection',
    orderIndex: '03',
    // [DUMMY] Replace with real Coral Reef screenshot in public/projects/coral-reef.jpg
    imagePath: '/projects/coral-reef.jpg',
    imageAlt: 'Coral Reef Health Detection YOLOv11 underwater inspection preview',
    title: 'Coral Reef Health Detection',
    featured: true,
    category: 'Computer Vision',
    year: '2025',
    tagline: 'Underwater object detection for bleached vs. healthy coral colonies',
    metricValue: 'YOLOv11',
    metricContext: 'Marjan Dataset V3',
    summary:
      'Underwater vision detector built with Ultralytics YOLOv11 on Marjan Dataset V3 to localize and assess coral reef health states under murky ocean visibility.',
    caseStudy: {
      problem:
        'Manual underwater reef surveys are slow and require marine biology specialists, while underwater imagery suffers from color attenuation, turbidity, and dense overlapping colonies.',
      role:
        'CV Engineer. Prepared Marjan Dataset V3 annotations, evaluated YOLOv11 model scales, and analyzed failure cases on low-contrast bleached colonies.',
      architectureAndTradeoffs: [
        'Selected YOLOv11 over two-stage detectors to preserve real-time frame throughput for eventual edge/ROV video inspection.',
        'Applied targeted HSV and underwater contrast augmentations rather than aggressive color jitter that could blur the visual boundary between healthy and partially bleached coral.',
      ],
      evaluation: {
        // [DUMMY] Add exact mAP@0.5 and test split figures when finalized
        metric: 'Object detection evaluated on mAP@0.5 and per-class precision/recall',
        dataset: 'Marjan Dataset V3 underwater coral imagery',
        split: 'Standard train / validation / test split',
        baseline: 'Unaugmented default YOLO training configuration',
      },
      limitations: [
        'Performance degrades on severe blue-green color cast and occluded distant colonies where bounding-box annotations overlap.',
      ],
    },
    stack: ['Ultralytics YOLO', 'PyTorch', 'OpenCV'],
    links: [
      { label: 'Repository', href: 'https://github.com/sands225' },
    ],
  },
  {
    slug: 'poultry-disease-detection',
    title: 'Poultry Disease Detection',
    featured: false,
    category: 'Computer Vision',
    year: '2025',
    tagline: 'Real-time visual screening service with YOLOv11 and FastAPI',
    metricValue: 'YOLOv11 · FastAPI',
    metricContext: 'End-to-end inference API',
    summary:
      'Computer vision screening pipeline serving Ultralytics YOLOv11 predictions behind a containerized FastAPI service for rapid poultry health inspection.',
    caseStudy: {
      problem:
        'Early visual indicators of poultry disease are often missed in high-density farms until outbreaks spread, yet farm operators need lightweight mobile-accessible screening rather than complex notebooks.',
      role:
        'AI and Backend Engineer. Trained the YOLOv11 detector, wrapped inference in an async FastAPI service with image validation, and packaged the runtime in Docker.',
      architectureAndTradeoffs: [
        'Separated model weight loading into FastAPI lifespan hooks so requests reuse a warm in-memory session instead of reloading weights per call.',
        'Used lightweight YOLOv11 nano/small checkpoints to keep CPU inference viable on budget deployment servers without requiring dedicated GPUs.',
      ],
      evaluation: {
        // [DUMMY] Add verified mAP and p95 latency metrics before launch
        metric: 'End-to-end detection and API inference verification',
        dataset: 'Curated poultry visual health inspection images',
        split: 'Hold-out validation split + API latency smoke tests',
        baseline: 'Manual visual screening without automated localization',
      },
      limitations: [
        'Visual screening serves as a triage aid only and cannot replace laboratory veterinary diagnostics.',
      ],
    },
    stack: ['Ultralytics YOLO', 'FastAPI', 'OpenCV', 'Docker'],
    links: [
      { label: 'Repository', href: 'https://github.com/sands225' },
    ],
  },
  {
    slug: 'explainable-gallstone-classification',
    title: 'Explainable Gallstone Classification',
    featured: false,
    category: 'NLP/ML',
    year: '2026',
    tagline: 'Clinical tabular ML with nested cross-validation and SHAP/LIME interpretability',
    metricValue: 'Nested CV',
    // [DUMMY] Update publication status if submitted or published
    metricContext: 'SHAP/LIME · IEEE format (unpublished)',
    summary:
      'Leakage-free nested cross-validation pipeline for gallstone risk classification, paired with global SHAP and local LIME explanations written in IEEE manuscript format.',
    caseStudy: {
      problem:
        'Clinical tabular ML studies frequently report inflated scores due to preprocessing leakage and hyperparameter tuning on the test fold, while black-box predictions lack the interpretability clinicians require.',
      role:
        'Researcher and ML Engineer. Implemented nested cross-validation pipelines in scikit-learn, ran SHAP/LIME feature attribution audits, and authored the IEEE-format technical manuscript.',
      architectureAndTradeoffs: [
        'Enforced strict inner/outer nested CV with all scaling and imputation fitted strictly inside each training fold, sacrificing headline score optimism for trustworthy generalization estimates.',
        'Paired global SHAP summaries with per-patient LIME explanations so clinicians can verify both cohort-level risk drivers and individual predictions.',
      ],
      evaluation: {
        // [DUMMY] Add exact outer-fold AUC / F1 numbers from manuscript before launch
        metric: 'Outer-fold nested cross-validation ROC-AUC and F1-score',
        dataset: 'Clinical gallstone diagnostic tabular dataset',
        split: 'Nested stratified K-fold cross-validation (zero leakage)',
        baseline: 'Single-split non-nested tree and linear baselines',
      },
      limitations: [
        'Manuscript is currently unpublished and evaluated on a single-source clinical dataset; external multi-hospital cohort validation is required before any clinical use.',
      ],
    },
    stack: ['scikit-learn', 'SHAP/LIME', 'Python'],
    links: [
      { label: 'Write-up', href: '#contact' },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'tecart-head-ds',
    index: '01',
    title: 'Head of Data Science',
    organization: 'Technology Artisan (TecArt), Universitas Udayana',
    period: 'Feb 2026 — Dec 2026',
    kind: 'role',
    summary:
      'Lead the Data Science division at TecArt. Design the AI and Machine Learning curriculum, run technical workshops, and teach core modeling topics to student members.',
  },
  {
    id: 'unud-db-assistant',
    index: '02',
    title: 'Database Practicum Assistant',
    organization: 'Information Technology, Universitas Udayana',
    period: 'Feb 2026 — Jun 2026',
    kind: 'role',
    summary:
      'Write lab exercises and guide undergraduate students through relational database design, from ERD and Physical Data Modeling (PDM) to writing SQL DDL and DML queries.',
  },
  {
    id: 'tecart-staff-de',
    index: '03',
    title: 'Staff of Data Engineering Division',
    organization: 'Technology Artisan (TecArt), Universitas Udayana',
    period: 'Feb 2025 — Dec 2025',
    kind: 'role',
    summary:
      'Co-organized Data Engineering workshops and prepared study materials covering data preparation and relational storage for student members.',
  },
  {
    id: 'unud-alprog-assistant',
    index: '04',
    title: 'Algorithms & Programming Practicum Assistant',
    organization: 'Information Technology, Universitas Udayana',
    period: 'Aug 2025 — Dec 2025',
    kind: 'role',
    summary:
      'Prepared lab assignments and mentored freshmen on foundational algorithms in C, along with structured academic lab report formatting.',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'ai-ml',
    label: 'AI / ML',
    workflow: 'Modeling, retrieval, vision, and explainability',
    items: [
      'PyTorch',
      'timm',
      'Ultralytics YOLO',
      'OpenCV',
      'scikit-learn',
      'LangChain',
      'ChromaDB',
      'SHAP/LIME',
    ],
  },
  {
    id: 'backend-data',
    label: 'Backend & Data',
    workflow: 'APIs, persistence, and low-latency state',
    items: ['FastAPI', 'Laravel', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'frontend-tools',
    label: 'Frontend & Tools',
    workflow: 'Interfaces, version control, and containers',
    items: ['React', 'Tailwind CSS', 'Git', 'Docker'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
