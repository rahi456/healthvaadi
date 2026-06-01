export type PolicyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'ordered-list'; items: string[] }
  | { type: 'subheading'; text: string };

export type PolicySection = {
  title: string;
  blocks: PolicyBlock[];
  subsections?: { title: string; blocks: PolicyBlock[] }[];
};

export const privacyPolicyIntro = {
  title: 'Privacy Policy for HealthVadi.com',
  paragraphs: [
    'HealthVadi.com ("HealthVadi", "Company", "we", "our", or "us") values your privacy and is committed to protecting your personal and sensitive health information. This Privacy Policy explains how we collect, use, disclose, store, process, and safeguard your information when you access or use our website, mobile applications, telemedicine services, wellness programs, diagnostic services, or related healthcare offerings.',
    'By accessing or using HealthVadi.com, you agree to the practices described in this Privacy Policy.',
  ],
};

export const privacyPolicySections: PolicySection[] = [
  {
    title: '1. Company Details',
    blocks: [
      { type: 'subheading', text: 'Legal Entity' },
      {
        type: 'paragraph',
        text: 'HealthVadi.com is operated and managed by:',
      },
      { type: 'paragraph', text: 'Sudarshan Holistic Wellness Pvt Ltd' },
      { type: 'subheading', text: 'Contact Information' },
      {
        type: 'list',
        items: [
          'Website: https://healthvadi.com',
          'Email: info@healthvadi.com',
          'Phone: 7065111888',
        ],
      },
      { type: 'subheading', text: 'Grievance Officer' },
      {
        type: 'paragraph',
        text: 'In accordance with applicable data protection and information technology laws, the Company has appointed a Grievance Officer.',
      },
    ],
  },
  {
    title: '2. Scope of This Privacy Policy',
    blocks: [
      { type: 'paragraph', text: 'This Privacy Policy applies to:' },
      {
        type: 'list',
        items: [
          'Website visitors',
          'Registered users',
          'Patients and healthcare service users',
          'Individuals booking consultations or diagnostics',
          'Wellness program participants',
          'Mobile application users',
          'Healthcare professionals using the platform',
          'Telemedicine and online consultation users',
        ],
      },
      {
        type: 'paragraph',
        text: 'This policy applies to all products, services, software, applications, and digital platforms owned or operated by HealthVadi.',
      },
    ],
  },
  {
    title: '3. Information We Collect',
    blocks: [
      {
        type: 'paragraph',
        text: 'We collect information necessary to provide healthcare, wellness, diagnostic, and digital health services.',
      },
    ],
    subsections: [
      {
        title: '3.1 Personal Information',
        blocks: [
          { type: 'paragraph', text: 'We may collect:' },
          {
            type: 'list',
            items: ['Full name', 'Mobile number', 'Email address'],
          },
        ],
      },
      {
        title: '3.2 Sensitive Personal & Health Data',
        blocks: [
          {
            type: 'paragraph',
            text: 'HealthVadi may collect and process sensitive personal data including:',
          },
          {
            type: 'list',
            items: [
              'Medical history',
              'Symptoms and diagnoses',
              'Prescriptions',
              'Lab reports and diagnostic records',
              'Consultation records',
              'Health assessments',
              'Lifestyle and wellness information',
              'Uploaded medical documents, scans, and images',
              'Insurance-related healthcare information',
            ],
          },
          { type: 'subheading', text: 'Enhanced Protection for Health Data' },
          {
            type: 'paragraph',
            text: 'Health-related information is treated as highly sensitive personal data and is protected through enhanced administrative, technical, and physical safeguards, including:',
          },
          {
            type: 'list',
            items: [
              'End-to-end encryption where applicable',
              'Secure access controls',
              'Role-based authorization',
              'Restricted employee access',
              'Encrypted storage systems',
              'Secure healthcare data transmission protocols',
              'Regular security monitoring and audits',
            ],
          },
          {
            type: 'paragraph',
            text: 'We process such information strictly for healthcare, operational, legal, and consented purposes.',
          },
        ],
      },
      {
        title: '3.3 Payment & Transaction Information',
        blocks: [
          { type: 'paragraph', text: 'When making payments or subscriptions, we may collect:' },
          {
            type: 'list',
            items: [
              'Billing address',
              'Transaction IDs',
              'Payment gateway references',
              'Subscription information',
            ],
          },
          {
            type: 'paragraph',
            text: 'Complete debit/credit card information is not stored on our servers. Payments are securely processed through authorized third-party payment gateways.',
          },
        ],
      },
      {
        title: '3.4 Automatically Collected Information',
        blocks: [
          { type: 'paragraph', text: 'We may automatically collect:' },
          {
            type: 'list',
            items: [
              'IP address',
              'Browser information',
              'Device identifiers',
              'Operating system details',
              'Website usage analytics',
              'Session activity',
              'Referral URLs',
              'Cookies and tracking identifiers',
              'Approximate location information (subject to permissions)',
            ],
          },
        ],
      },
    ],
  },
  {
    title: '4. How We Use Your Information',
    blocks: [
      { type: 'paragraph', text: 'We use information for purposes including:' },
      { type: 'subheading', text: 'Healthcare & Medical Services' },
      {
        type: 'list',
        items: [
          'Scheduling consultations and appointments',
          'Facilitating telemedicine services',
          'Maintaining medical records',
          'Providing diagnostic and wellness services',
          'Coordinating with healthcare providers',
        ],
      },
      { type: 'subheading', text: 'Operational Purposes' },
      {
        type: 'list',
        items: [
          'User account management',
          'Customer support',
          'Payment processing',
          'Fraud prevention',
          'Technical maintenance',
        ],
      },
      { type: 'subheading', text: 'Communication Purposes' },
      {
        type: 'list',
        items: [
          'Appointment reminders',
          'Service updates',
          'Prescription notifications',
          'Wellness recommendations',
          'Customer support communications',
        ],
      },
      { type: 'subheading', text: 'Marketing Communications' },
      {
        type: 'paragraph',
        text: 'Promotional and marketing communications will only be sent where legally permitted or where consent has been obtained.',
      },
      {
        type: 'paragraph',
        text: 'Users may opt out of promotional emails, SMS messages, or marketing notifications at any time by:',
      },
      {
        type: 'list',
        items: [
          'Clicking the unsubscribe link',
          'Updating account settings',
          'Contacting info@healthvadi.com',
        ],
      },
      {
        type: 'paragraph',
        text: 'Operational and healthcare-related communications may still be sent where necessary.',
      },
    ],
  },
  {
    title: '5. Legal Basis for Processing Information',
    blocks: [
      { type: 'paragraph', text: 'We process information based on:' },
      {
        type: 'list',
        items: [
          'User consent',
          'Healthcare service requirements',
          'Contractual obligations',
          'Compliance with legal obligations',
          'Legitimate business interests',
          'Medical and public health requirements',
        ],
      },
    ],
  },
  {
    title: '6. DPDP Act Compliance & User Rights',
    blocks: [
      {
        type: 'paragraph',
        text: 'HealthVadi aims to comply with applicable provisions of the Digital Personal Data Protection Act (DPDP Act), Information Technology Act, and other applicable laws.',
      },
      { type: 'subheading', text: 'User Rights' },
      { type: 'paragraph', text: 'Subject to applicable law, users may request to:' },
      {
        type: 'list',
        items: [
          'Access their personal data',
          'Correct inaccurate information',
          'Withdraw consent',
          'Delete personal data',
          'Restrict processing',
          'Request data portability',
          'Opt out of marketing communications',
        ],
      },
      { type: 'subheading', text: 'Withdrawal of Consent' },
      {
        type: 'paragraph',
        text: 'Users may withdraw consent for data processing at any time by:',
      },
      {
        type: 'list',
        items: [
          'Contacting info@healthvadi.com',
          'Updating privacy preferences in account settings',
          'Submitting a written request',
        ],
      },
      {
        type: 'paragraph',
        text: 'Withdrawal of consent may affect our ability to provide certain healthcare or platform services.',
      },
      { type: 'subheading', text: 'Account Deletion & Data Removal Procedure' },
      {
        type: 'paragraph',
        text: 'Users may request account deletion and removal of personal data by:',
      },
      {
        type: 'ordered-list',
        items: [
          'Logging into their account settings (if enabled), or',
          'Sending a request to info@healthvadi.com',
        ],
      },
      { type: 'paragraph', text: 'The request should include:' },
      {
        type: 'list',
        items: [
          'Registered email or phone number',
          'Identity verification details',
          'Specific deletion request',
        ],
      },
      { type: 'subheading', text: 'Processing Timeline' },
      {
        type: 'list',
        items: [
          'Acknowledgment: Within 7 business days',
          'Resolution or action: Typically within 15–30 business days',
        ],
      },
      { type: 'paragraph', text: 'Certain information may be retained:' },
      {
        type: 'list',
        items: [
          'To comply with legal obligations',
          'For healthcare record retention requirements',
          'Fraud prevention',
          'Dispute resolution',
          'Regulatory compliance',
        ],
      },
      { type: 'subheading', text: 'Complaint & Grievance Escalation Process' },
      {
        type: 'paragraph',
        text: 'If users are dissatisfied with our handling of personal data:',
      },
      {
        type: 'paragraph',
        text: 'Step 1: Contact the Grievance Officer directly.',
      },
      {
        type: 'paragraph',
        text: 'Step 2: If unresolved, users may escalate complaints to applicable regulatory or legal authorities under relevant laws.',
      },
      {
        type: 'paragraph',
        text: 'We aim to address grievances fairly and promptly.',
      },
    ],
  },
  {
    title: '7. Cookies & Tracking Technologies',
    blocks: [
      { type: 'paragraph', text: 'We use cookies and related technologies for:' },
      {
        type: 'list',
        items: [
          'Website functionality',
          'User authentication',
          'Analytics and performance monitoring',
          'Personalized experiences',
          'Security and fraud prevention',
        ],
      },
      {
        type: 'paragraph',
        text: 'Users may control cookies through browser settings. Disabling cookies may affect certain website features.',
      },
    ],
  },
  {
    title: '8. Sharing & Disclosure of Information',
    blocks: [
      { type: 'paragraph', text: 'We do not sell personal information.' },
      { type: 'paragraph', text: 'We may share information with:' },
      { type: 'subheading', text: 'Healthcare Providers' },
      {
        type: 'list',
        items: ['Doctors', 'Hospitals', 'Clinics', 'Diagnostic laboratories', 'Wellness experts'],
      },
      { type: 'subheading', text: 'Service Providers' },
      {
        type: 'list',
        items: [
          'Payment processors',
          'Cloud hosting providers',
          'Communication vendors',
          'Analytics partners',
          'Customer support providers',
        ],
      },
      { type: 'subheading', text: 'Legal Authorities' },
      { type: 'paragraph', text: 'Information may be disclosed:' },
      {
        type: 'list',
        items: [
          'To comply with legal obligations',
          'Pursuant to court orders',
          'During investigations',
          'To protect legal rights and public safety',
        ],
      },
      { type: 'subheading', text: 'Business Transfers' },
      {
        type: 'paragraph',
        text: 'Information may be transferred in connection with mergers, acquisitions, or restructuring, subject to confidentiality obligations.',
      },
    ],
  },
  {
    title: '9. Data Storage & Security',
    blocks: [
      { type: 'subheading', text: 'Data Storage Location' },
      {
        type: 'paragraph',
        text: 'User data is primarily stored on secure servers located in India and/or jurisdictions with appropriate data protection safeguards.',
      },
      {
        type: 'paragraph',
        text: 'We use commercially reasonable security measures including:',
      },
      {
        type: 'list',
        items: [
          'SSL encryption',
          'Secure cloud infrastructure',
          'Firewalls',
          'Intrusion detection systems',
          'Access control mechanisms',
          'Data encryption',
          'Periodic security assessments',
        ],
      },
      {
        type: 'paragraph',
        text: 'Despite our efforts, no electronic transmission or storage system is completely secure.',
      },
      {
        type: 'paragraph',
        text: 'Users should maintain confidentiality of their account credentials.',
      },
    ],
  },
  {
    title: '10. Data Breach Notification',
    blocks: [
      {
        type: 'paragraph',
        text: 'In the event of a data breach, unauthorized access, or security incident affecting personal information, HealthVadi will:',
      },
      {
        type: 'list',
        items: [
          'Investigate the incident promptly',
          'Take appropriate containment and remediation measures',
          'Notify affected users and applicable authorities where legally required',
          'Provide relevant information regarding protective steps users may take',
        ],
      },
      {
        type: 'paragraph',
        text: 'Notifications will be made in accordance with applicable legal and regulatory requirements.',
      },
    ],
  },
  {
    title: '11. Telemedicine & Online Consultation Disclaimer',
    blocks: [
      {
        type: 'paragraph',
        text: 'If HealthVadi provides online consultations or telemedicine services, users acknowledge and agree to the following:',
      },
      { type: 'subheading', text: 'Limitations of Teleconsultation' },
      {
        type: 'paragraph',
        text: 'Telemedicine services may have limitations compared to in-person medical examinations, including:',
      },
      {
        type: 'list',
        items: [
          'Inability to conduct physical examinations',
          'Dependence on user-provided information',
          'Technical disruptions or connectivity limitations',
        ],
      },
      { type: 'subheading', text: 'User Responsibility' },
      { type: 'paragraph', text: 'Users are responsible for:' },
      {
        type: 'list',
        items: [
          'Providing accurate and complete medical information',
          'Sharing relevant medical history',
          'Uploading correct reports and prescriptions',
          'Following medical advice responsibly',
        ],
      },
      { type: 'subheading', text: 'Emergency Care Exclusion' },
      {
        type: 'paragraph',
        text: 'HealthVadi teleconsultation services are not intended for:',
      },
      {
        type: 'list',
        items: [
          'Medical emergencies',
          'Life-threatening conditions',
          'Critical care situations',
        ],
      },
      {
        type: 'paragraph',
        text: 'In emergencies, users should immediately contact local emergency medical services or visit the nearest hospital.',
      },
    ],
  },
  {
    title: '12. Data Retention',
    blocks: [
      { type: 'paragraph', text: 'We retain information only for as long as necessary for:' },
      {
        type: 'list',
        items: [
          'Healthcare service delivery',
          'Medical documentation',
          'Legal compliance',
          'Fraud prevention',
          'Tax and accounting purposes',
          'Dispute resolution',
        ],
      },
      {
        type: 'paragraph',
        text: 'Retention periods may vary based on applicable healthcare and regulatory requirements.',
      },
    ],
  },
  {
    title: "13. Children's Privacy",
    blocks: [
      {
        type: 'paragraph',
        text: 'HealthVadi does not knowingly collect personal information from children under 13 years of age without parental or guardian consent.',
      },
      {
        type: 'paragraph',
        text: 'If unauthorized collection is discovered, we will take reasonable steps to remove such information.',
      },
    ],
  },
  {
    title: '14. Third-Party Links & Services',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our platform may contain links to third-party websites or healthcare services.',
      },
      { type: 'paragraph', text: 'We are not responsible for:' },
      {
        type: 'list',
        items: [
          'External privacy practices',
          'Third-party security standards',
          'Content on external websites',
        ],
      },
      {
        type: 'paragraph',
        text: 'Users should independently review third-party privacy policies.',
      },
    ],
  },
  {
    title: '15. International Data Transfers',
    blocks: [
      {
        type: 'paragraph',
        text: 'Where necessary, user information may be processed or transferred outside the user’s jurisdiction subject to appropriate safeguards and applicable legal requirements.',
      },
      {
        type: 'paragraph',
        text: 'By using our services, users consent to such transfers where legally permitted.',
      },
    ],
  },
  {
    title: '16. Medical Disclaimer',
    blocks: [
      {
        type: 'paragraph',
        text: 'Content available on HealthVadi.com is intended for informational and educational purposes only and does not replace:',
      },
      {
        type: 'list',
        items: [
          'Professional medical advice',
          'Medical diagnosis',
          'In-person healthcare treatment',
          'Emergency healthcare services',
        ],
      },
      {
        type: 'paragraph',
        text: 'Users should always consult qualified healthcare professionals before making healthcare decisions.',
      },
    ],
  },
  {
    title: '17. Communication Monitoring',
    blocks: [
      {
        type: 'paragraph',
        text: 'To improve quality, HealthVadi may monitor or record:',
      },
      {
        type: 'list',
        items: ['Calls', 'Chats', 'Emails', 'Video consultations'],
      },
      { type: 'paragraph', text: 'Such monitoring may be used for:' },
      {
        type: 'list',
        items: [
          'Quality assurance',
          'Training',
          'Legal compliance',
          'Fraud prevention',
        ],
      },
    ],
  },
  {
    title: '18. Changes to This Privacy Policy',
    blocks: [
      { type: 'paragraph', text: 'We may update this Privacy Policy periodically due to:' },
      {
        type: 'list',
        items: [
          'Legal or regulatory updates',
          'Operational changes',
          'Technology upgrades',
          'New services or features',
        ],
      },
      {
        type: 'paragraph',
        text: 'Updated versions will be published on this page with revised dates.',
      },
      {
        type: 'paragraph',
        text: 'Continued use of the platform after updates constitutes acceptance of the revised policy.',
      },
    ],
  },
  {
    title: '19. Contact Us',
    blocks: [
      { type: 'paragraph', text: 'For privacy-related requests or questions, contact:' },
      { type: 'paragraph', text: 'HealthVadi Privacy Team' },
      {
        type: 'list',
        items: [
          'Website: https://healthvadi.com',
          'Support Email: info@healthvadi.com',
        ],
      },
    ],
  },
  {
    title: '20. User Consent',
    blocks: [
      {
        type: 'paragraph',
        text: 'By accessing or using HealthVadi.com, users acknowledge that they have read, understood, and agreed to this Privacy Policy and consent to the collection and processing of information as described herein.',
      },
    ],
  },
];

export const privacyPolicyDisclaimer =
  'This Privacy Policy template is provided for informational and drafting purposes only and should be reviewed by a qualified legal professional before publication to ensure compliance with applicable healthcare, telemedicine, privacy, and data protection laws.';
