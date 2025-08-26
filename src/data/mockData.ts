import { Document } from "@/components/DocumentCard";

export const mockDocuments: Document[] = [
  {
    id: "1",
    title: "Employment Law: Wrongful Termination Standards in California",
    summary: "This document outlines the legal framework for wrongful termination claims in California, including at-will employment exceptions, protected class discrimination, and whistleblower protections under state and federal law.",
    content: `Employment Law: Wrongful Termination Standards in California

OVERVIEW
California follows the at-will employment doctrine, which means that either the employer or employee can terminate the employment relationship at any time, for any reason, or for no reason at all. However, there are several important exceptions to this general rule.

EXCEPTIONS TO AT-WILL EMPLOYMENT

1. Public Policy Violations
Employees cannot be terminated for:
- Refusing to violate a law
- Reporting illegal activities (whistleblowing)
- Filing workers' compensation claims
- Taking legally protected leave (FMLA, CFRA)

2. Implied Contract
Even without a written contract, an implied contract can be formed through:
- Employee handbooks stating specific disciplinary procedures
- Oral promises of job security
- Established company practices

3. Breach of Good Faith and Fair Dealing
This covenant is implied in every employment relationship and prohibits:
- Terminating employees to avoid paying earned commissions
- Firing employees shortly before vesting in benefit plans
- Discharging employees for discriminatory reasons

PROTECTED CLASSES
California law prohibits termination based on:
- Race, color, national origin
- Religion or creed
- Sex, gender, gender identity, gender expression
- Sexual orientation
- Age (40 and older)
- Disability (physical or mental)
- Medical condition
- Genetic information
- Marital status
- Military or veteran status
- Political activities or affiliations

REMEDIES AND DAMAGES
Successful wrongful termination claims may result in:
- Reinstatement to former position
- Back pay and lost benefits
- Front pay for future losses
- Emotional distress damages
- Punitive damages (in cases involving discrimination)
- Attorney's fees and costs

STATUTE OF LIMITATIONS
- Discrimination claims: Must file with DFEH within 3 years
- Contract violations: Generally 2-4 years depending on type
- Public policy violations: Typically 2 years

CONCLUSION
While California maintains at-will employment as the default, numerous statutory and common law protections exist to prevent unlawful terminations. Employees who believe they have been wrongfully terminated should consult with an employment attorney to evaluate their claims.`,
    type: "Case Law",
    date: "2024-01-15",
    relevanceScore: 0.92,
    url: "https://example.com/employment-law-ca"
  },
  {
    id: "2",
    title: "Contract Law: Force Majeure Clauses in Commercial Agreements",
    summary: "Analysis of force majeure provisions in commercial contracts, including COVID-19 pandemic implications, interpretation standards, and best practices for drafting comprehensive force majeure clauses.",
    content: `Contract Law: Force Majeure Clauses in Commercial Agreements

INTRODUCTION
Force majeure, literally meaning "superior force" in French, refers to unforeseeable circumstances that prevent a party from fulfilling a contract. The COVID-19 pandemic has brought renewed attention to these clauses.

ELEMENTS OF FORCE MAJEURE
To successfully invoke force majeure, the affected party must typically demonstrate:

1. Unforeseeable Event
- The event was not reasonably foreseeable at contract formation
- Natural disasters, wars, government actions typically qualify
- Economic hardship alone generally does not qualify

2. Beyond Control
- The event was outside the party's reasonable control
- Party could not have prevented or avoided the event
- Must show mitigation efforts were attempted

3. Causal Connection
- Direct causal link between the event and inability to perform
- Performance must be actually prevented, not just made more difficult or expensive

DRAFTING CONSIDERATIONS

Specific vs. General Language
- Specific events: "acts of God, war, terrorism, pandemic, government action"
- General catchall: "any other cause beyond reasonable control"
- Hybrid approach often recommended

Notice Requirements
- Timing: Usually within 30-60 days of event
- Content: Description of event, impact on performance, mitigation efforts
- Method: Written notice to specified parties

PANDEMIC IMPLICATIONS
The COVID-19 pandemic has led to increased litigation over force majeure clauses:

- Government shutdown orders may qualify as force majeure
- Supply chain disruptions require case-by-case analysis
- Financial hardship alone typically insufficient
- "Pandemic" specifically mentioned in newer contracts

BEST PRACTICES
1. Include comprehensive but specific event lists
2. Define key terms clearly
3. Establish clear notice procedures
4. Include mitigation obligations
5. Address partial vs. complete excusal
6. Consider allocation of costs and risks
7. Include termination provisions for extended force majeure

ALTERNATIVES TO FORCE MAJEURE
- Material Adverse Change (MAC) clauses
- Frustration of purpose doctrine
- Impossibility/impracticability doctrines
- Hardship clauses

CONCLUSION
Well-drafted force majeure clauses can provide essential protection in uncertain times. However, courts interpret these provisions narrowly, making specific and comprehensive drafting crucial for effective protection.`,
    type: "Legal Analysis",
    date: "2024-02-03",
    relevanceScore: 0.87,
    url: "https://example.com/force-majeure-contracts"
  },
  {
    id: "3",
    title: "Privacy Law: GDPR Compliance for US Companies",
    summary: "Comprehensive guide to GDPR compliance requirements for US companies handling EU personal data, including data processing principles, individual rights, and penalties for non-compliance.",
    content: `Privacy Law: GDPR Compliance for US Companies

OVERVIEW
The General Data Protection Regulation (GDPR) applies to any organization that processes personal data of EU residents, regardless of where the organization is located. This creates significant compliance obligations for US companies.

TERRITORIAL SCOPE
GDPR applies to US companies that:
- Offer goods/services to EU residents (regardless of payment)
- Monitor behavior of EU residents (including website analytics)
- Process EU personal data as a processor for another controller

KEY PRINCIPLES

1. Lawfulness, Fairness, and Transparency
- Must have legal basis for processing
- Processing must be fair and transparent to individuals
- Clear privacy notices required

2. Purpose Limitation
- Data collected for specified, explicit, legitimate purposes
- Cannot process for incompatible purposes without new legal basis

3. Data Minimization
- Collect only data adequate, relevant, and limited to purposes
- Regular review of data holdings required

4. Accuracy
- Keep personal data accurate and up to date
- Take steps to correct or delete inaccurate data

5. Storage Limitation
- Keep data only as long as necessary for purposes
- Implement data retention schedules

6. Integrity and Confidentiality
- Process data securely using appropriate technical/organizational measures
- Protect against unauthorized access, loss, destruction

INDIVIDUAL RIGHTS
EU residents have the right to:
- Access their personal data
- Rectification of inaccurate data
- Erasure ("right to be forgotten")
- Restrict processing
- Data portability
- Object to processing
- Not be subject to automated decision-making

COMPLIANCE REQUIREMENTS

Data Protection Officer (DPO)
Required if company:
- Is a public authority
- Conducts large-scale systematic monitoring
- Processes large-scale special category data

Privacy Impact Assessments
Required for processing likely to result in high risk to individuals

Data Breach Notification
- Report to supervisory authority within 72 hours
- Notify individuals if high risk of harm

INTERNATIONAL TRANSFERS
Transfers to US require:
- Adequacy decision (none currently for US)
- Appropriate safeguards (SCCs, BCRs)
- Derogations for specific situations

PENALTIES
Maximum fines:
- €20 million or 4% of global annual turnover (whichever is higher)
- €10 million or 2% of global annual turnover for certain violations

PRACTICAL STEPS FOR US COMPANIES
1. Assess if GDPR applies to your operations
2. Conduct data mapping exercise
3. Review and update privacy policies
4. Implement individual rights response procedures
5. Establish data breach response plan
6. Review vendor agreements and data transfers
7. Consider appointing a DPO or privacy officer
8. Implement privacy by design principles

CONCLUSION
GDPR compliance requires significant investment in privacy infrastructure and processes. US companies cannot afford to ignore these requirements given the substantial penalties and reputational risks involved.`,
    type: "Regulation",
    date: "2024-01-28",
    relevanceScore: 0.79,
    url: "https://example.com/gdpr-compliance-us"
  },
  {
    id: "4",
    title: "Intellectual Property: Software Patent Eligibility Post-Alice",
    summary: "Analysis of software patent eligibility requirements following the Alice Corp. v. CLS Bank Supreme Court decision, including the two-step test and strategies for drafting patent-eligible software claims.",
    content: `Intellectual Property: Software Patent Eligibility Post-Alice

BACKGROUND
The Supreme Court's decision in Alice Corp. v. CLS Bank International (2014) significantly impacted software patent eligibility by establishing a framework for analyzing abstract idea claims under 35 U.S.C. § 101.

THE ALICE TWO-STEP TEST

Step One: Abstract Idea Analysis
Courts determine whether the claims are directed to an abstract idea, including:
- Fundamental economic practices
- Methods of organizing human activity
- Mathematical concepts
- Mental processes

Step Two: Inventive Concept Analysis
If claims are directed to abstract ideas, courts examine whether they contain an "inventive concept" - elements that transform the abstract idea into patent-eligible subject matter.

ABSTRACT IDEA CATEGORIES

Mathematical Concepts
- Mathematical relationships, formulas, equations
- Mathematical calculations
- Pure mathematical algorithms

Mental Processes
- Concepts performed in the human mind
- Observations, evaluations, judgments, opinions
- Mental steps that can be performed by humans

Methods of Organizing Human Activity
- Fundamental economic principles
- Commercial or legal interactions
- Managing personal behavior or relationships

INVENTIVE CONCEPT CONSIDERATIONS

Insufficient for Inventive Concept:
- Generic computer implementation
- Well-understood, routine, conventional activities
- Field of use limitations
- Insignificant extra-solution activity

Potentially Sufficient:
- Specific technological improvements
- Particular technical implementation
- Solving technological problems
- Unconventional computer operations

SUCCESSFUL STRATEGIES

Focus on Technical Improvements
- Emphasize how invention improves computer technology
- Describe specific technical problems solved
- Avoid abstract business method language

Detailed Technical Implementation
- Include specific algorithms and architectures
- Describe particular data structures
- Explain technical interactions between components

Claim Specificity
- Avoid overly broad functional claiming
- Include technical limitations
- Describe specific technological environments

RECENT TRENDS

Federal Circuit Decisions
- Increasing emphasis on technical character
- More detailed claim construction analysis
- Growing importance of specification disclosure

USPTO Guidance
- 2019 Revised Patent Subject Matter Eligibility Guidance
- Focus on whether claims integrate abstract ideas into practical applications
- Emphasis on specific technological improvements

DRAFTING RECOMMENDATIONS

1. Emphasize Technical Character
- Focus on technological problems and solutions
- Describe specific computer implementations
- Avoid business method terminology

2. Detailed Specifications
- Include technical implementation details
- Describe technological advantages
- Explain technical interactions

3. Strategic Claiming
- Include dependent claims with technical features
- Avoid purely functional claiming
- Consider system and method claim combinations

4. Prosecution Strategy
- Argue technical improvements early
- Distinguish prior art on technical grounds
- Emphasize unconventional technical features

CONCLUSION
While Alice has made software patent prosecution more challenging, patents for genuine technological innovations remain obtainable. Success requires careful attention to technical character and detailed implementation disclosure.`,
    type: "Supreme Court Decision",
    date: "2024-02-10",
    relevanceScore: 0.84,
    url: "https://example.com/alice-software-patents"
  },
  {
    id: "5",
    title: "Corporate Law: Delaware Court of Chancery - Business Judgment Rule",
    summary: "Examination of the business judgment rule as applied by Delaware courts, including the standard of review, conditions for protection, and circumstances that may overcome the presumption.",
    content: `Corporate Law: Delaware Court of Chancery - Business Judgment Rule

OVERVIEW
The business judgment rule is a cornerstone of Delaware corporate law that provides directors with protection from personal liability for business decisions made in good faith, on an informed basis, and in the honest belief that the action was in the best interests of the corporation.

FUNDAMENTAL PRINCIPLES

Presumptive Protection
The rule creates a presumption that directors:
- Acted in good faith
- Were adequately informed
- Believed their actions were in the corporation's best interests
- Were disinterested and independent

Standard of Review
Under the business judgment rule, courts will not review the substantive merits of business decisions, focusing instead on the decision-making process.

ELEMENTS OF PROTECTION

Good Faith
- Honest belief that action serves corporate interests
- Absence of self-dealing or improper motives
- No knowing violation of law

Informed Decision
- Adequate information gathering before decision
- Reasonable reliance on advisors and experts
- Sufficient deliberation given time constraints

Due Care
- Attention and care ordinarily exercised by prudent directors
- Active participation in board deliberations
- Reasonable monitoring of corporate affairs

CIRCUMSTANCES DEFEATING THE RULE

Self-Interest
- Financial interest in transaction
- Receiving improper personal benefit
- Material conflicts of interest

Lack of Independence
- Controlled by interested party
- Dominated by CEO or other interested director
- Lack of arm's length dealing

Bad Faith
- Intentional dereliction of duty
- Conscious disregard of duties
- Acting with improper motives

Lack of Due Care
- Gross negligence in decision-making process
- Failure to become informed
- Abdication of directorial duties

ENHANCED SCRUTINY SITUATIONS

Revlon Duties
When sale of company becomes inevitable:
- Duty to maximize shareholder value
- Reasonable investigation of alternatives
- No absolute auction requirement

Unocal Standard
For defensive measures against takeovers:
- Reasonable investigation of threat
- Proportionate response to threat
- Good faith and reasonable investigation required

Entire Fairness Review
When business judgment rule doesn't apply:
- Fair dealing and fair price analysis
- Burden on defendants to prove fairness
- Independent director approval may shift burden

PRACTICAL IMPLICATIONS

Board Governance
- Maintain independence and disinterestedness
- Ensure adequate information gathering
- Document decision-making processes
- Use independent advisors when appropriate

Risk Management
- Establish robust compliance programs
- Regular board education and training
- Clear conflicts of interest policies
- Proper committee structures

Documentation
- Detailed board minutes
- Record of information reviewed
- Basis for decisions
- Dissenting views if applicable

RECENT DEVELOPMENTS

Caremark Claims
Oversight liability for failure to monitor:
- Must show sustained failure to exercise oversight
- Red flags requiring board attention
- Good faith efforts at compliance systems

Corwin Doctrine
Informed, uncoerced shareholder approval:
- Can restore business judgment rule protection
- Requires full disclosure
- Majority of minority approval preferred

CONCLUSION
The business judgment rule remains a powerful protection for directors who fulfill their fiduciary duties. Understanding its requirements and limitations is essential for effective corporate governance and risk management.`,
    type: "Case Law",
    date: "2024-01-22",
    relevanceScore: 0.91,
    url: "https://example.com/business-judgment-rule"
  },
  {
    id: "6",
    title: "Securities Law: Regulation D Private Placement Exemptions",
    summary: "Overview of Regulation D safe harbor exemptions for private securities offerings, including Rules 504, 506(b), and 506(c), with compliance requirements and limitations for each exemption.",
    content: `Securities Law: Regulation D Private Placement Exemptions

INTRODUCTION
Regulation D provides three key exemptions from Securities Act registration requirements for private offerings: Rules 504, 506(b), and 506(c). These safe harbors enable capital formation while maintaining investor protection.

RULE 504 - SMALL OFFERINGS

Offering Limits
- Maximum $10 million in 12-month period
- Aggregation with other exemptions required
- No specific purchaser limitations

Eligible Issuers
- Most private companies
- Excludes investment companies
- Excludes certain "bad actors"

Disclosure Requirements
- No federal disclosure mandates
- State law disclosure may apply
- Antifraud provisions always apply

Resale Restrictions
- Securities freely tradable if:
  * Registered under state law, OR
  * Sold under state exemption permitting resale, OR
  * Sold only to accredited investors

RULE 506(b) - PRIVATE OFFERINGS

Offering Limits
- No maximum offering amount
- Unlimited accredited investors
- Maximum 35 non-accredited investors

Investor Requirements
- Non-accredited investors must be sophisticated
- Issuer must reasonably believe investors can evaluate risks
- Purchaser representatives permitted

Disclosure Requirements
- Material information to non-accredited investors
- Same information provided to all purchasers
- Opportunity to ask questions and receive answers

General Solicitation
- Prohibited under Rule 506(b)
- Pre-existing relationship generally required
- Passive website posting may be permitted

RULE 506(c) - GENERAL SOLICITATION PERMITTED

Key Features
- Unlimited offering amount
- General solicitation permitted
- Only accredited investors may purchase

Verification Requirements
- Must take reasonable steps to verify accredited status
- Third-party verification safe harbors
- Documentation requirements

Verification Methods
- Income verification (tax returns, W-2s)
- Net worth verification (financial statements)
- Third-party confirmations
- Prior investment history

ACCREDITED INVESTOR DEFINITION

Individual Qualifications
- Income over $200,000 (or $300,000 joint) in each of two years
- Net worth over $1 million (excluding primary residence)
- Knowledgeable employees of fund
- Licensed investment professionals

Entity Qualifications
- Banks, insurance companies, investment companies
- Employee benefit plans with $5 million in assets
- Entities with $5 million in assets
- Entities owned entirely by accredited investors

GENERAL COMPLIANCE REQUIREMENTS

Form D Filing
- File within 15 days of first sale
- File amendments for material changes
- Available for public inspection

Bad Actor Disqualification
- Disqualifies offerings if covered persons have disqualifying events
- Includes felonies, SEC actions, other regulatory violations
- Reasonable care exception for entity disqualifications

Integration Analysis
- Separate offerings must be truly separate
- Safe harbors for 6-month gaps
- Facts and circumstances test

State Law Coordination
- Federal exemption doesn't preempt state law
- State notice filings often required
- State merit review may apply (except Rule 506 offerings)

BEST PRACTICES

Documentation
- Private placement memorandum
- Subscription agreements
- Investor questionnaires
- Legal opinions

Marketing Materials
- Avoid general solicitation (Rule 506(b))
- Ensure compliance with antifraud rules
- Consider state law implications

Investor Relations
- Maintain current investor lists
- Provide required disclosures
- Handle investor communications properly

PENALTIES FOR NON-COMPLIANCE
- Loss of exemption
- Rescission rights
- SEC enforcement actions
- Criminal penalties for willful violations

CONCLUSION
Regulation D exemptions provide valuable capital-raising opportunities for private companies. However, compliance requires careful attention to federal and state requirements, proper documentation, and ongoing regulatory obligations.`,
    type: "SEC Regulation",
    date: "2024-02-05",
    relevanceScore: 0.76
  }
];

export const generateMockSummary = (query: string): string => {
  const summaries = {
    "employment": "The search results reveal comprehensive information about employment law, particularly focusing on wrongful termination standards and at-will employment exceptions. Key findings include public policy protections for employees, discrimination prohibitions, and available remedies for wrongful termination claims.",
    "contract": "Your query returned detailed analysis of contract law principles, with particular emphasis on force majeure clauses and their interpretation in commercial agreements. The pandemic has highlighted the importance of well-drafted force majeure provisions.",
    "privacy": "The search identified current privacy law requirements, especially GDPR compliance obligations for US companies. The results emphasize the territorial scope of GDPR and practical steps for compliance.",
    "patent": "The results focus on intellectual property law, specifically software patent eligibility following the Alice decision. The documents provide guidance on the two-step test and strategies for successful patent applications.",
    "corporate": "Corporate law search results emphasize director fiduciary duties and the business judgment rule as applied by Delaware courts. The materials cover protection standards and circumstances that may defeat the presumption.",
    "securities": "The securities law results detail private placement exemptions under Regulation D, including the various rules and compliance requirements for different types of offerings."
  };

  const queryLower = query.toLowerCase();
  for (const [key, summary] of Object.entries(summaries)) {
    if (queryLower.includes(key)) {
      return summary;
    }
  }

  return `Based on your search query "${query}", the system has identified relevant legal documents covering various aspects of the law. The results include case law, regulations, and legal analyses that provide comprehensive coverage of the topics most relevant to your inquiry. Each document has been ranked by relevance to ensure the most pertinent information is presented first.`;
};