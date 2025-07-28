import type { Regulation, FilterOption } from './types';
import { Landmark, Building, Globe, Scale, Banknote, Shield, Package } from 'lucide-react';

export const REGULATIONS_DATA: Regulation[] = [
  {
    id: 'SR-11-7',
    title: 'SR 11-7: Guidance on Model Risk Management',
    source: 'Federal Reserve',
    jurisdiction: 'USA',
    industry: 'Banking',
    documentUrl: 'https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm',
    summary:
      "SR 11-7, issued by the Federal Reserve, is a cornerstone of model risk management (MRM) supervision for U.S. banking organizations. It establishes a comprehensive framework designed to manage the risks associated with the use of quantitative models in financial decision-making. The guidance articulates that model risk encompasses not only the potential for financial loss due to incorrect model outputs but also the risks of flawed business strategies and reputational damage. It mandates a rigorous, enterprise-wide approach, emphasizing that effective MRM is critical for the safety and soundness of banking institutions. The framework rests on three pillars: robust model development, implementation, and use; a comprehensive and independent model validation process; and a strong governance structure with active oversight from the board of directors and senior management. This guidance has profoundly shaped industry practices, pushing firms to move beyond treating MRM as a technical, back-office function to viewing it as a critical component of risk management and corporate governance.",
    keyTakeaways: [
      'Establish a firm-wide model risk management framework.',
      'Maintain a comprehensive model inventory.',
      'Ensure independent and effective model validation.',
      'Board and senior management oversight is critical.',
      'Model risk includes financial, reputational, and strategic risks.',
      'Documentation must be detailed throughout the model lifecycle.',
    ],
    actionItems: [
      'Review and update MRM policies and procedures to align fully with SR 11-7.',
      'Conduct a comprehensive gap analysis against the guidance requirements.',
      'Allocate sufficient, skilled resources for model validation and governance functions.',
      'Provide regular, role-specific training for all staff involved in the model lifecycle.',
      'Implement a formal process for tracking and remediating model issues.',
    ],
    bankFIRelevance:
      "This is a cornerstone regulation for U.S. banks. Compliance is mandatory and subject to regular, intense supervisory review by the Federal Reserve. Non-compliance can lead to significant regulatory actions, including Matters Requiring Attention (MRAs), enforcement actions, and restrictions on business activities. The principles of SR 11-7 are now considered standard practice globally.",
    icon: Landmark,
    fullText: `SR 11-7: Guidance on Model Risk Management

The Federal Reserve System (Federal Reserve) is issuing this guidance to highlight its supervisory expectations for an effective framework for managing the risks associated with the use of models by banking organizations. This guidance applies to all banking organizations for which the Federal Reserve is the primary federal supervisor.

Model risk is the potential for adverse consequences from decisions based on incorrect or misused model outputs and reports. Model risk can lead to financial loss, poor business and strategic decision-making, or damage to a banking organization's reputation. A banking organization should manage model risk as it would other types of risk, with a robust framework that includes policies, procedures, and processes for all aspects of the model lifecycle.

The supervisory guidance outlines the core components of an effective model risk management (MRM) framework:

1.  Model Development, Implementation, and Use: A banking organization should have a sound process for developing, implementing, and using models. This process should be well-documented and should include rigorous testing to ensure that models are conceptually sound, appropriate for their intended use, and perform as expected.

2.  Model Validation: Model validation is the set of processes and activities intended to verify that models are performing as expected, in line with their design objectives and business uses. An effective validation framework includes three core elements:
    a.  Conceptual Soundness: The evaluation of the model's design and construction, including the underlying assumptions, theory, and mathematical logic.
    b.  Ongoing Monitoring: The continuous assessment of model performance to ensure it remains acceptable and to identify any need for adjustment or recalibration.
    c.  Outcomes Analysis: The comparison of model outputs with actual outcomes to evaluate the model's accuracy and performance.

    Model validation should be performed by staff with the necessary expertise and independence from the model development and use functions.

3.  Governance, Policies, and Controls: A banking organization should have a strong governance framework for model risk management, with clear roles and responsibilities for the board of directors, senior management, and all personnel involved in the model lifecycle. The board of directors has the ultimate responsibility for the organization's MRM framework. Senior management is responsible for implementing the framework and ensuring that it is effective. The framework should be supported by comprehensive policies and procedures, as well as a robust internal control environment.

This guidance should be implemented by banking organizations in a manner that is commensurate with their size, nature, and complexity, as well as the extent and sophistication of their use of models. The Federal Reserve will assess the effectiveness of a banking organization's MRM framework during its regular supervisory activities.
`,
  },
  {
    id: 'OCC-2011-12',
    title: 'OCC 2011-12: Supervisory Guidance on Model Risk Management',
    source: 'OCC',
    jurisdiction: 'USA',
    industry: 'Banking',
    documentUrl: 'https://www.occ.gov/news-issuances/bulletins/2011/bulletin-2011-12.html',
    summary:
      "Issued by the Office of the Comptroller of the Currency (OCC), Bulletin 2011-12 provides substantively identical model risk management guidance to the Federal Reserve's SR 11-7, creating a harmonized supervisory expectation for U.S. banking institutions. It applies to all national banks and federal savings associations. The bulletin emphasizes that relying on quantitative models for decision-making inevitably creates risk, which must be managed with the same rigor as other risk types like credit and market risk. It details the importance of a disciplined, end-to-end process for the model lifecycle, from development and documentation to implementation and use. A key theme is the need for a strong control environment, which includes comprehensive documentation, rigorous independent validation, and robust governance to ensure models are performing as intended and to mitigate the risk of adverse consequences from model errors or misuse. The OCC's guidance solidifies the idea that MRM is a critical discipline for ensuring the safety and soundness of the financial system.",
    keyTakeaways: [
      'Importance of a robust, independent model validation process.',
      'Need for clear roles and responsibilities across the three lines of defense.',
      'Documentation must be thorough, transparent, and meet specific standards.',
      'Ongoing monitoring is essential to track model performance and identify degradation.',
      'The board and senior management have ultimate responsibility for MRM.',
    ],
    actionItems: [
      'Validate all models in use, with prioritization based on model risk and materiality.',
      'Develop and implement a risk-based tiering system for all models in the inventory.',
      'Ensure model developers and validators have distinct reporting lines and functional independence.',
      'Implement automated tools and dashboards for model monitoring and reporting to senior management.',
      'Formally document and approve any exceptions or limitations to model use.',
    ],
    bankFIRelevance:
      "Essential for all national banks and federal savings associations supervised by the OCC. The OCC expects institutions to have a model risk management framework that is commensurate with their size, complexity, and risk profile. Examiners regularly assess the adequacy of MRM frameworks, and deficiencies can result in supervisory findings and enforcement actions.",
    icon: Building,
    fullText: `OCC 2011-12: Supervisory Guidance on Model Risk Management

This bulletin provides supervisory guidance for national banks and federal savings associations on managing model risk. The Office of the Comptroller of the Currency (OCC) expects every bank to have a model risk management framework that is appropriate for the bank's size, complexity, and risk profile.

The use of models invariably presents model risk, the potential for adverse consequences from decisions based on incorrect or misused model outputs and reports. This risk is inherent and should be managed as part of a bank's broader risk management framework. The OCC's guidance emphasizes a comprehensive approach to managing model risk throughout the model's life cycle.

Key components of an effective model risk management framework include:

1.  Model Development, Implementation, and Use: Banks should adopt a disciplined and knowledgeable approach to model development. The process should be well-documented, including the model's purpose, design, operating instructions, and known limitations. Before a model is used, it should be subject to developmental testing to ensure it is appropriate for its intended purpose and performs as expected.

2.  Model Validation: Model validation is a critical, independent process to check that models are sound. The validation process should be conducted by staff with appropriate expertise who are independent of the model development and use process. Validation involves a degree of independence that increases with the level of model risk. Validation should include:
    a.  Evaluation of Conceptual Soundness: This includes assessing the quality of the model design and construction.
    b.  Ongoing Monitoring: Banks should monitor model performance on an ongoing basis to ensure that models remain valid.
    c.  Outcomes Analysis: This involves comparing model outputs with corresponding actual outcomes.

3.  Governance, Policies, and Controls: The board of directors and senior management are responsible for establishing a strong governance and control framework for model risk. This includes written policies and procedures that provide clear, consistent, and enforceable guidance. A complete inventory of all models used by the bank is a key component of the governance framework.

This guidance is intended to be applied to all models used by a bank for decision-making, including models for assessing capital adequacy, valuing exposures, measuring risk, and managing client assets. The OCC will assess a bank's model risk management framework as part of its supervisory activities. Deficiencies in a bank's framework may result in supervisory action.
`,
  },
  {
    id: 'SS1-23',
    title: 'SS1/23: Model risk management principles for banks',
    source: 'PRA',
    jurisdiction: 'UK',
    industry: 'Banking',
    documentUrl: 'https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks',
    summary:
      "The Prudential Regulation Authority's (PRA) Supervisory Statement 1/23 marks a significant step-change in the UK's regulatory approach to model risk management. Moving towards a more principles-based regime, it sets out five high-level principles that apply to all models used by UK-regulated banks, extending beyond traditional capital models to include those for financial reporting, business decision-making, and even those incorporating artificial intelligence (AI) and machine learning (ML). The principles cover: model identification and risk classification, governance, the model lifecycle, independent validation, and the assurance role of internal audit. While less prescriptive than its U.S. counterparts, the PRA's approach is designed to be universally applicable and proportionate. It places a strong emphasis on board accountability and requires firms to maintain a comprehensive, risk-tiered model inventory. The overarching goal is to ensure firms have a deep understanding of their model risk landscape and are managing it effectively to ensure their safety and soundness.",
    keyTakeaways: [
      'Five core principles covering the entire model lifecycle from identification to retirement.',
      'A broad definition of "model" that is technology-agnostic and includes AI/ML.',
      'Emphasis on a proportionate approach, allowing firms to tailor their MRM framework.',
      'Specific expectations for the board and senior management, including annual reporting.',
      'Formal requirement for a model inventory with a clear risk-based tiering system.',
      'An explicit role for Internal Audit in providing independent assurance over the MRM framework.',
    ],
    actionItems: [
      'Conduct a full review and align existing MRM frameworks with the five new principles.',
      'Develop and implement a policy for defining what constitutes a model within the organization.',
      'Create and maintain a detailed, enterprise-wide, risk-tiered model inventory.',
      'Strengthen the role and capabilities of the second (validation) and third (audit) lines of defense.',
      'Establish a formal process for the board to review and approve the firm\'s MRM framework annually.',
    ],
    bankFIRelevance:
      "This is a key regulatory expectation for all UK-regulated banks. Firms were expected to conduct a self-assessment against these principles and develop remediation plans to address any identified gaps by the end of 2023. The PRA is actively supervising firms against this statement, and it is a major area of focus during supervisory reviews.",
    icon: Globe,
    fullText: `SS1/23: Model risk management principles for banks

This Prudential Regulation Authority (PRA) Supervisory Statement (SS) sets out the PRA’s expectations for banks’ management of model risk. It is relevant to all UK-regulated banks, building societies, and PRA-designated investment firms. This SS should be read in conjunction with the relevant parts of the PRA Rulebook.

The PRA has developed five principles for an effective model risk management (MRM) framework. These principles are intended to be applied in a flexible and proportionate manner, taking into account a firm's size, business activities, and the complexity and extent of its model use.

Principle 1: Model identification and risk classification
Firms should have a clear and comprehensive definition of a model. They should establish and maintain a robust process for identifying all models in use and for assessing their associated risks. This process should result in a complete model inventory, where each model is assigned a risk tier based on its materiality and uncertainty.

Principle 2: Governance
The board is ultimately responsible for model risk and the effectiveness of the MRM framework. The board should approve the framework and ensure it is embedded across the firm. Senior management should be responsible for its implementation. There should be clear roles and responsibilities, and a designated senior manager should have overall accountability for MRM.

Principle 3: Model development, implementation, and use
The model lifecycle should be subject to appropriate standards, controls, and testing. This includes ensuring that data used for models is appropriate and of high quality. Documentation should be comprehensive, covering the model's design, assumptions, limitations, and intended use.

Principle 4: Independent model validation
Firms must have a strong and independent model validation function. The validation process should provide robust challenge to model developers and users. The scope and depth of validation activities should be proportionate to the model's risk. Validation should cover the entire model lifecycle and include a review of the model's conceptual soundness, ongoing monitoring, and outcomes analysis.

Principle 5: Internal audit
The internal audit function should provide independent assurance to the board on the effectiveness of the firm's MRM framework. This includes reviewing the framework itself and assessing whether it is being implemented effectively across the firm.

Firms are expected to have undertaken an initial self-assessment against the principles in this SS and, where necessary, prepared remediation plans to address any identified shortcomings.
`,
  },
  {
    id: 'EBA-GL-2021-05',
    title: 'EBA Guidelines on internal governance',
    source: 'EBA',
    jurisdiction: 'EU',
    industry: 'Cross-industry',
    documentUrl: 'https://www.eba.europa.eu/regulation-and-policy/internal-governance/guidelines-on-internal-governance-under-crd-iv',
    summary:
      "The European Banking Authority's (EBA) Guidelines on internal governance set out detailed requirements for credit institutions and investment firms across the EU. These guidelines are a cornerstone of the EU's prudential framework, aiming to ensure that firms have robust and transparent governance arrangements. They cover a wide range of topics, including the role and composition of the management body, the establishment of a clear organisational structure with well-defined lines of responsibility, and the implementation of effective risk management and internal control systems. A key aspect of the guidelines is the emphasis on creating a strong risk culture within the organisation, where risk-taking is aligned with the institution's strategy and risk appetite. The guidelines also detail requirements for the establishment of independent risk management, compliance, and internal audit functions, which form the three lines of defense. While not exclusively focused on models, these guidelines provide the foundational governance framework within which model risk must be managed, making them highly relevant to MRM.",
    keyTakeaways: [
      'Establishes the "three lines of defense" model (business units, risk/compliance, internal audit).',
      'Defines the roles and responsibilities of the management body (board) and its committees.',
      'Requires a clear and transparent organisational structure.',
      'Mandates the establishment of an independent and robust risk management function.',
      'Emphasizes the importance of a sound risk culture throughout the institution.',
      'Sets requirements for outsourcing, remuneration policies, and treatment of conflicts of interest.',
    ],
    actionItems: [
      'Review and document the firm\'s organisational structure and lines of responsibility.',
      'Ensure the management body has a diverse and adequate skill set, including in risk management.',
      'Confirm the independence and resources of the risk management, compliance, and internal audit functions.',
      'Conduct regular assessments of the firm\'s risk culture.',
      'Align remuneration policies with the firm\'s long-term interests and risk strategy.',
    ],
    bankFIRelevance:
      'These guidelines are fundamental for all credit institutions and investment firms operating in the EU. National Competent Authorities (NCAs) are responsible for their enforcement, and compliance is a key part of the Supervisory Review and Evaluation Process (SREP). Deficiencies in governance are a primary cause of firm failures and will attract significant supervisory scrutiny.',
    icon: Package,
    fullText: `EBA Guidelines on internal governance under CRD IV - Summary

These Guidelines, issued by the European Banking Authority (EBA), specify the internal governance arrangements that credit institutions and investment firms must have in place as required by the Capital Requirements Directive (CRD IV).

The objective of these guidelines is to ensure that institutions have robust governance arrangements, effective processes and mechanisms to manage the risks to which they are or might be exposed, and a clear organisational structure with well-defined, transparent and consistent lines of responsibility.

Key areas covered by the Guidelines:

1.  Role and composition of the management body: The guidelines set out detailed requirements for the management body (equivalent to a board of directors), including its collective suitability, diversity, and the establishment of committees (e.g., risk committee, audit committee, nomination committee). The management body is ultimately responsible for the institution's strategy and for overseeing its implementation by senior management.

2.  Risk culture and business conduct: Institutions are required to foster a sound risk culture. This involves promoting an environment where employees understand and take responsibility for managing risk, and where the institution's values and conduct standards are upheld. Remuneration policies must be consistent with and promote sound and effective risk management.

3.  Risk Management Framework: The guidelines require the establishment of an independent and permanent risk management function. This function is responsible for identifying, assessing, managing, and reporting on all material risks. It must have sufficient stature, authority, and resources to be effective.

4.  Three Lines of Defence: The guidelines embed the concept of the three lines of defence model:
    *   First Line: Business units that take on risk.
    *   Second Line: The risk management and compliance functions that oversee risk.
    *   Third Line: The internal audit function that provides independent assurance.

5.  Internal Control Framework: Institutions must have an effective internal control system to ensure the reliability of financial reporting, compliance with laws and regulations, and the effectiveness and efficiency of operations. This includes having an independent compliance function and an internal audit function.

6.  Organisational Structure: The organisational structure of an institution should be clear and transparent, ensuring that there are no impediments to effective risk management and supervision.

Compliance with these guidelines is assessed by national supervisors as part of their ongoing supervisory review, in particular the Supervisory Review and Evaluation Process (SREP).
`,
  },
  {
    id: 'MIFID-II',
    title: 'MiFID II: Algorithmic Trading and Model Governance',
    source: 'ESMA',
    jurisdiction: 'EU',
    industry: 'Asset Management',
    documentUrl: 'https://www.esma.europa.eu/policy-rules/mifid-ii-and-mifir',
    summary:
      "The Markets in Financial Instruments Directive II (MiFID II), a cornerstone of EU financial regulation, imposes significant, albeit indirect, model governance obligations on firms using algorithmic trading strategies. The regulations effectively treat trading algorithms as high-risk models due to their potential to create market distortions. Regulatory Technical Standard 6 (RTS 6) details specific and stringent requirements for the testing, monitoring, and control of these algorithms. It mandates that firms conduct rigorous conformance testing before deploying any new or changed algorithm. Firms must also have a robust framework for real-time monitoring to detect any signs of disorderly trading, along with pre-trade and post-trade controls to manage risk. A critical requirement is the 'kill switch,' a mechanism that allows the firm to immediately halt any algorithm that is behaving erratically. This regulatory framework forces firms to apply model-risk-style governance to their trading systems to ensure market integrity and stability.",
    keyTakeaways: [
      'Mandatory conformance testing of all algorithms before deployment and after any changes.',
      'Real-time monitoring of all algorithmic trading activity is required.',
      "Firms must have effective systems and risk controls, such as price collars and volume limits.",
      "Requires a 'kill switch' functionality to immediately halt erroneous algorithms.",
      'An annual self-assessment and validation of the algorithmic trading framework is necessary.',
    ],
    actionItems: [
      'Document and rigorously test all trading algorithms, including stress testing for adverse market conditions.',
      'Implement and document pre-trade and post-trade controls to prevent market disruption.',
      'Establish a clear governance structure for the entire algorithmic trading lifecycle.',
      'Ensure robust business continuity plans are in place for system failures or market stress events.',
      'Conduct and document the annual self-assessment process thoroughly.',
    ],
    bankFIRelevance:
      "This is a critical regulation for any EU financial institution engaged in algorithmic trading, including investment banks, asset managers, and high-frequency trading firms. The rules are designed to increase market transparency and stability. National competent authorities (NCAs) have significant powers to investigate and penalize non-compliance, including fines and business restrictions.",
    icon: Banknote,
    fullText: `MiFID II: Algorithmic Trading and Model Governance - Summary of Relevant Articles

The Markets in Financial Instruments Directive II (MiFID II) and its accompanying regulation (MiFIR) establish a comprehensive regulatory framework for financial markets in the European Union. Article 17 of MiFID II specifically addresses algorithmic trading.

Article 17(1) - General Obligations
An investment firm that engages in algorithmic trading shall have in place effective systems and risk controls suitable to the business it operates to ensure that its trading systems are resilient, have sufficient capacity, are subject to appropriate trading thresholds and limits and prevent the sending of erroneous orders or the system otherwise functioning in a way that may create or contribute to a disorderly market.

Such a firm shall also have in place effective systems and risk controls to ensure the trading systems cannot be used for any purpose that is contrary to Regulation (EU) No 596/2014 [Market Abuse Regulation] or to the rules of a trading venue to which it is connected.

The investment firm shall have in place effective business continuity arrangements to deal with any failure of its trading systems and shall ensure its systems are fully tested and properly monitored to ensure they meet the requirements laid down in this paragraph.

Article 17(2) - Notification
An investment firm that engages in algorithmic trading in a Member State shall notify the competent authority of its home Member State and of the trading venue of which it is a member or participant.

Regulatory Technical Standards (RTS 6)
The European Securities and Markets Authority (ESMA) has developed detailed Regulatory Technical Standards (RTS) to supplement these high-level requirements. Key aspects of RTS 6 include:

-   Conformance Testing: Firms must test their algorithms to ensure they work correctly and in accordance with the firm's requirements and the rules of the trading venue. This must be done prior to deployment or any substantial change.
-   Risk Controls: Firms must implement various pre-trade and post-trade risk controls. This includes price collars, maximum order values, and maximum messages limits.
-   Kill Functionality: A firm must be able to cancel, with immediate effect, any or all of its unexecuted orders. This is often referred to as a "kill switch."
-   Annual Self-Assessment: Firms must undertake an annual self-assessment of their systems and controls and produce a validation report, which must be made available to the competent authority upon request.
-   Stress Testing: Algorithms must be stress-tested against scenarios of disorderly trading conditions.

These requirements effectively treat trading algorithms as high-risk models that require a robust governance and control framework similar to that expected for model risk management.
`,
  },
  {
    id: 'CFPB-2017-01',
    title: 'CFPB: Using Alternative Data for Credit Underwriting',
    source: 'CFPB',
    jurisdiction: 'USA',
    industry: 'Fintech',
    documentUrl: 'https://www.consumerfinance.gov/about-us/blog/cfpb-issues-guidance-using-alternative-data-and-modeling-techniques-credit-process/',
    summary:
      "This guidance from the Consumer Financial Protection Bureau (CFPB) addresses the burgeoning use of alternative data sources (such as utility payments, rental history, or even social media data) and complex machine learning models in credit underwriting. The CFPB acknowledges the significant potential of these innovations to expand credit access to 'credit invisible' or thin-file consumers who are poorly served by traditional credit scoring systems. However, the bulletin serves as a strong reminder that all lending models, regardless of their complexity or the novelty of the data they use, must strictly comply with existing fair lending laws. This includes the Equal Credit Opportunity Act (ECOA), which prohibits discrimination, and the Fair Credit Reporting Act (FCRA), which requires firms to provide clear and accurate reasons for adverse credit decisions (adverse action notices). This places a significant compliance burden on firms, requiring them to develop and validate models that are not only predictively powerful but also demonstrably fair and explainable.",
    keyTakeaways: [
      'Alternative data and AI/ML models can be used to expand credit access.',
      'All models are subject to fair lending laws like the Equal Credit Opportunity Act (ECOA).',
      'Models must be tested for fairness and disparate impact against protected classes.',
      'The ability to provide clear and accurate adverse action notices is a key compliance requirement.',
      'Firms must maintain robust Compliance Management Systems (CMS) to manage these risks.',
    ],
    actionItems: [
      'Conduct a thorough fair lending risk assessment of any new data sources or modeling techniques before implementation.',
      'Implement robust model explainability techniques (e.g., SHAP, LIME) to generate compliant adverse action notices.',
      'Ensure the compliance team has the necessary expertise and is deeply involved in the model development and validation process.',
      'Regularly audit and monitor models for potential biases and discriminatory outcomes post-deployment.',
      'Thoroughly document all aspects of model design, data usage, and fairness testing.',
    ],
    bankFIRelevance:
      "This guidance is highly relevant for fintechs and innovative banks exploring the use of AI/ML and alternative data for credit decisions. It signals that while the CFPB is open to innovation, it will not tolerate violations of consumer protection laws. The ability to manage the 'black box' problem and ensure fairness is a critical prerequisite for deploying these models and will be a major focus of CFPB supervision and enforcement.",
    icon: Shield,
    fullText: `CFPB Guidance on Using Alternative Data and Modeling Techniques in the Credit Process

This is a summary of the principles outlined in the Consumer Financial Protection Bureau's (CFPB) public communications and no-action letters regarding the use of alternative data and advanced modeling techniques.

The CFPB recognizes that the use of alternative data and more sophisticated modeling techniques, including machine learning, may have the potential to expand access to credit and help consumers build a credit history. Many of these new approaches seek to evaluate the creditworthiness of consumers who have limited or no traditional credit history ("credit invisible" or "thin file" consumers).

While encouraging innovation, the CFPB emphasizes that existing consumer protection laws and regulations still apply, regardless of the technology or data used. Key legal and regulatory obligations include:

1.  Equal Credit Opportunity Act (ECOA): ECOA, implemented by Regulation B, prohibits discrimination on a prohibited basis in any aspect of a credit transaction. Prohibited bases include race, color, religion, national origin, sex, marital status, and age. Lenders using alternative data and machine learning models must ensure that their models do not result in unlawful discrimination. This requires robust testing for disparate impact and ensuring that the model does not use prohibited bases, either directly or through proxies.

2.  Fair Credit Reporting Act (FCRA): FCRA, implemented by Regulation V, imposes obligations on both credit reporting agencies and the users of consumer reports. When a lender takes an adverse action against a consumer (such as denying credit) based in whole or in part on information in a consumer report, the lender must provide the consumer with an adverse action notice. This notice must include, among other things, the name of the credit reporting agency that supplied the report and the consumer's right to obtain a free copy of their report.

    Furthermore, if the adverse action is based on data obtained from a third party that is not a consumer report, the lender still has an obligation under ECOA to provide the principal reason(s) for the adverse action. This can be challenging for complex, "black box" machine learning models. Lenders must have a way to generate accurate and understandable reasons for their credit decisions.

3.  Unfair, Deceptive, or Abusive Acts or Practices (UDAAP): The Dodd-Frank Act gives the CFPB authority to take action against UDAAPs. A lender's use of alternative data or complex models could be considered a UDAAP if, for example, it is not transparent about the data it uses or if the model is unreliable and leads to consumer harm.

In summary, the CFPB supports responsible innovation that expands access to credit. However, firms must have a robust Compliance Management System (CMS) to manage the risks associated with these new technologies. This includes thorough testing for fair lending compliance, ensuring model explainability, and maintaining transparency with consumers.
`,
  },
];

export const SOURCES: FilterOption[] = [
  { value: 'all', label: 'All Sources' },
  { value: 'Federal Reserve', label: 'Federal Reserve' },
  { value: 'OCC', label: 'OCC' },
  { value: 'PRA', label: 'PRA (UK)' },
  { value: 'ESMA', label: 'ESMA (EU)' },
  { value: 'CFPB', label: 'CFPB' },
  { value: 'EBA', label: 'EBA (EU)' },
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
  { value: 'Cross-industry', label: 'Cross-industry' },
];
