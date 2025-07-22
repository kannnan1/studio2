import type { Regulation, FilterOption } from './types';
import { Landmark, Building, Globe, Scale, Banknote, Shield } from 'lucide-react';

export const REGULATIONS_DATA: Regulation[] = [
  {
    id: 'SR-11-7',
    title: 'SR 11-7: Guidance on Model Risk Management',
    source: 'Federal Reserve',
    jurisdiction: 'USA',
    industry: 'Banking',
    documentUrl: 'https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm',
    summary:
      "SR 11-7 provides comprehensive supervisory guidance on model risk management for all banking organizations supervised by the Federal Reserve. It emphasizes the importance of a strong governance framework, robust model development and implementation processes, and rigorous, independent validation.",
    keyTakeaways: [
      'Establish a firm-wide model risk management framework.',
      'Maintain a comprehensive model inventory.',
      'Ensure independent and effective model validation.',
      'Board and senior management oversight is critical.',
    ],
    actionItems: [
      'Review and update MRM policies and procedures.',
      'Conduct a gap analysis against SR 11-7 requirements.',
      'Allocate sufficient resources for model validation and governance.',
      'Provide regular training for all staff involved in the model lifecycle.',
    ],
    bankFIRelevance:
      "This is a cornerstone regulation for U.S. banks. Compliance is mandatory and subject to regular supervisory review. Non-compliance can lead to regulatory actions, including MRAs (Matters Requiring Attention) and enforcement actions.",
    icon: Landmark,
  },
  {
    id: 'OCC-2011-12',
    title: 'OCC 2011-12: Supervisory Guidance on Model Risk Management',
    source: 'OCC',
    jurisdiction: 'USA',
    industry: 'Banking',
    documentUrl: 'https://www.occ.gov/news-issuances/bulletins/2011/bulletin-2011-12.html',
    summary:
      "This bulletin from the Office of the Comptroller of the Currency (OCC) provides guidance for national banks on managing model risk. It is closely aligned with the Federal Reserve's SR 11-7 and covers the entire model lifecycle, from development to validation and use.",
    keyTakeaways: [
      'Importance of a robust model validation process.',
      'Need for clear roles and responsibilities.',
      'Documentation must be thorough and transparent.',
      'Ongoing monitoring is essential to track model performance.',
    ],
    actionItems: [
      'Validate all models in use, with a focus on high-risk models.',
      'Develop a risk-based tiering system for models.',
      'Ensure model developers and validators have distinct reporting lines.',
      'Implement automated tools for model monitoring and reporting.',
    ],
    bankFIRelevance:
      "Essential for all national banks and federal savings associations. The OCC expects institutions to have a model risk management framework that is commensurate with their size, complexity, and risk profile.",
    icon: Building,
  },
  {
    id: 'SS1-23',
    title: 'SS1/23: Model risk management principles for banks',
    source: 'PRA',
    jurisdiction: 'UK',
    industry: 'Banking',
    documentUrl: 'https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks',
    summary:
      "The Prudential Regulation Authority's (PRA) Supervisory Statement 1/23 sets out principles for managing model risk. It aims to improve the standard of model risk management in UK banks and designated investment firms, covering areas like governance, model lifecycle, and internal audit's role.",
    keyTakeaways: [
      'Five core principles covering the entire model lifecycle.',
      'Emphasis on a proportionate approach to MRM.',
      'Specific expectations for the board and senior management.',
      'Introduction of a model inventory with risk-based tiering.',
    ],
    actionItems: [
      'Align existing MRM frameworks with the five principles.',
      'Create and maintain a detailed, risk-tiered model inventory.',
      'Strengthen the role of the second and third lines of defense.',
      'Report on MRM effectiveness to the board annually.',
    ],
    bankFIRelevance:
      "This is a key regulatory expectation for all UK-regulated banks. Firms were expected to self-assess against these principles and develop remediation plans where gaps were identified. The PRA is actively supervising against this statement.",
    icon: Globe,
  },
  {
    id: 'MIFID-II',
    title: 'MiFID II: Algorithmic Trading and Model Governance',
    source: 'ESMA',
    jurisdiction: 'EU',
    industry: 'Asset Management',
    documentUrl: 'https://www.esma.europa.eu/policy-rules/mifid-ii-and-mifir',
    summary:
      "The Markets in Financial Instruments Directive II (MiFID II) includes stringent requirements for firms using algorithmic trading. This involves robust testing of algorithms, monitoring of their performance, and strong governance frameworks to prevent market disruption.",
    keyTakeaways: [
      'Mandatory testing of algorithms before deployment.',
      'Real-time monitoring of algorithmic trading activity.',
      'Firms must have effective systems and risk controls.',
      'Requires a 'kill switch' functionality to halt erroneous algorithms.',
    ],
    actionItems: [
      'Document and test all trading algorithms rigorously.',
      'Implement pre-trade and post-trade controls.',
      'Establish a clear governance structure for algorithmic trading.',
      'Ensure business continuity plans are in place for system failures.',
    ],
    bankFIRelevance:
      "Critical for any EU financial institution engaged in algorithmic trading, including banks and asset managers. The rules are designed to increase market transparency and stability, and regulators have significant powers to penalize non-compliance.",
    icon: Banknote,
  },
  {
    id: 'CFPB-2017-01',
    title: 'CFPB: Using Alternative Data for Credit Underwriting',
    source: 'CFPB',
    jurisdiction: 'USA',
    industry: 'Fintech',
    documentUrl: 'https://www.consumerfinance.gov/about-us/blog/cfpb-issues-guidance-using-alternative-data-and-modeling-techniques-credit-process/',
    summary:
      "The Consumer Financial Protection Bureau (CFPB) has issued guidance regarding the use of alternative data and machine learning models in credit underwriting. While encouraging innovation, the CFPB emphasizes that firms must ensure compliance with fair lending laws like the Equal Credit Opportunity Act (ECOA).",
    keyTakeaways: [
      'Alternative data can expand credit access.',
      'Models must be tested for fairness and disparate impact.',
      'Explainability of models (Adverse Action Notices) is key.',
      'Robust compliance management systems are required.',
    ],
    actionItems: [
      'Conduct a thorough fair lending risk assessment of any new data or models.',
      'Implement robust model explainability techniques.',
      'Ensure the compliance team is deeply involved in model development.',
      'Regularly audit models for potential biases.',
    ],
    bankFIRelevance:
      "Highly relevant for fintechs and banks exploring AI/ML for credit decisions. This guidance signals that while innovation is welcome, consumer protection and fair lending principles remain paramount and will be strictly enforced.",
    icon: Shield,
  },
];

export const SOURCES: FilterOption[] = [
  { value: 'all', label: 'All Sources' },
  { value: 'Federal Reserve', label: 'Federal Reserve' },
  { value: 'OCC', label: 'OCC' },
  { value: 'PRA', label: 'PRA (UK)' },
  { value: 'ESMA', label: 'ESMA (EU)' },
  { value: 'CFPB', label: 'CFPB' },
];

export const JURISDICTIONS: FilterOption[] = [
  { value: 'all', label: 'All Jurisdictions' },
  { value: 'USA', label: 'USA' },
  { value: 'UK', label: 'UK' },
  { value: 'EU', label: 'EU' },
];

export const INDUSTRIES: FilterOption[] = [
  { value: 'all', label: 'All Industries' },
  { value: 'Banking', label: 'Banking' },
  { value: 'Asset Management', label: 'Asset Management' },
  { value: 'Fintech', label: 'Fintech' },
];
