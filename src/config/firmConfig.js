/**
 * YELLOW BRICK SOLUTIONS — REUSABLE MULTI-CLIENT CA WEBSITE CONFIGURATION
 * -----------------------------------------------------------------------
 * To onboard a new Chartered Accountancy firm:
 * 1. Duplicate this project folder and create a dedicated Firebase project.
 * 2. Replace the configurable placeholder values below with verified details
 *    approved in writing by the concerned CA Firm.
 * 3. Review all copy against the latest ICAI Code of Ethics & Website Guidelines
 *    (https://www.icai.org/) before publishing to production.
 */

export const FIRM_CONFIG = {
  // Template metadata (for agency use)
  templateDeveloper: 'Yellow Brick Solutions',
  isSampleTemplate: true,

  // Firm Identification (Replace with actual CA Firm details)
  firmName: '[Sample CA Firm] & Associates',
  firmShortName: 'Sample CA Firm',
  firmSubtitle: 'Chartered Accountants',
  estYear: '1998',
  tagline: 'Chartered Accountancy Practice — Statutory Assurance, Taxation & Regulatory Information',

  // Verified Contact Details (Replace with official firm numbers & email)
  indiaPhone: '+91 11 4562 8900',
  usPhone: '+1 (914) 555-0192',
  whatsappNumber: '911145628900',
  email: 'office@samplecafirm.in',
  careersEmail: 'careers@samplecafirm.in',
  copyright: '© 2026 [Sample CA Firm] & Associates, Chartered Accountants. All Rights Reserved.',

  // Visual Theme Tokens (Editable per CA Firm)
  theme: {
    deepNavy: '#10233D',
    warmIvory: '#F5F1E8',
    champagneGold: '#C4A66A',
    white: '#FFFFFF',
    darkText: '#202936',
    lightGrey: '#F4F5F7',
  },

  // Feature Toggles (Confirm ICAI permissibility with the CA Firm before enabling)
  showWhatsappWidget: false, // Disabled by default for strict ICAI pull-model compliance; toggleable in Admin
  showProfileTab: true,
  icaiDisclaimerEnabled: true,
  icaiDisclaimerTitle: 'ICAI Website Guidelines — User Acknowledgement & Disclaimer',
  icaiDisclaimerText:
    'As per the guidelines and Code of Ethics of the Institute of Chartered Accountants of India (ICAI), Chartered Accountants are not permitted to solicit work or advertise. By clicking "I Agree & Enter Website", the user acknowledges that: (a) there has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from this Chartered Accountancy firm or any of its members to solicit any work through this website; (b) the user wishes to gain more information about the firm solely for their own informational use; and (c) any information obtained or materials downloaded from this website is completely at the user’s volition and does not create a client-professional relationship.',

  // Hero Configuration (Informational, non-promotional tone)
  hero: {
    badge: 'Chartered Accountants • Informational Practice Portal',
    headline: 'Independent Assurance, Taxation & Regulatory Advisory Practice',
    subheadline:
      'An informational portal providing an overview of our Chartered Accountancy practice, areas of professional work, statutory compliance calendars, and educational tax & regulatory updates.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    primaryCta: 'Areas of Practice',
    secondaryCta: 'Office & Contact Details',
  },

  // Factual Firm Overview Figures (Must be verified by the CA Firm before publishing)
  stats: [
    { id: 'st-1', label: 'Year Established', value: '1998', detail: 'Sample Configurable Value' },
    { id: 'st-2', label: 'Practice Areas', value: '09', detail: 'Core Professional Domains' },
    { id: 'st-3', label: 'Office Cities', value: '04', detail: 'Delhi, Mumbai, Bengaluru, Gurugram' },
    { id: 'st-4', label: 'Knowledge Tools', value: '05', detail: 'Informational Calculators' },
  ],

  sectionsVisible: {
    complianceTicker: true,
    aboutMetrics: true,
    practiceAreas: true,
    startupBanner: true,
    industries: true,
    leadership: true,
    knowledgePreview: true,
    consultation: true,
  },

  // Configurable Practice Highlights (Do not fabricate certificates or awards)
  empanelments: [
    { id: 'emp-1', title: 'ICAI Member Firm', subtitle: 'Registered Partnership Firm (Verify FRN)' },
    { id: 'emp-2', title: 'Statutory & Tax Practice', subtitle: 'Audit, Direct & Indirect Tax' },
    { id: 'emp-3', title: 'Corporate & FEMA Desk', subtitle: 'Companies Act & Regulatory Filings' },
    { id: 'emp-4', title: 'Multi-City Offices', subtitle: 'Configurable Branch Presence' },
  ],

  // Office Branches (Replace with verified office addresses)
  branches: [
    {
      id: 'br-del',
      city: 'New Delhi (Head Office)',
      address: 'Suite 402–406, Tolstoy House, 15 Tolstoy Marg, Connaught Place, New Delhi – 110001 (Sample Address)',
      phone: '+91 11 4562 8900',
      email: 'delhi@samplecafirm.in',
      hours: 'Mon – Sat: 9:30 AM – 6:30 PM IST',
      mapQuery: 'Connaught+Place+New+Delhi',
    },
    {
      id: 'br-mum',
      city: 'Mumbai',
      address: '804, Peninsula Business Park, Tower B, Lower Parel, Mumbai – 400013 (Sample Address)',
      phone: '+91 22 6814 2300',
      email: 'mumbai@samplecafirm.in',
      hours: 'Mon – Sat: 9:30 AM – 6:30 PM IST',
      mapQuery: 'Lower+Parel+Mumbai',
    },
    {
      id: 'br-blr',
      city: 'Bengaluru',
      address: '3rd Floor, Prestige Meridian II, MG Road, Bengaluru, Karnataka – 560001 (Sample Address)',
      phone: '+91 80 4123 7700',
      email: 'bengaluru@samplecafirm.in',
      hours: 'Mon – Fri: 9:30 AM – 6:30 PM IST',
      mapQuery: 'MG+Road+Bengaluru',
    },
    {
      id: 'br-ggn',
      city: 'Gurugram',
      address: 'Tower 9B, 6th Floor, DLF Cyber City, Phase III, Gurugram, Haryana – 122002 (Sample Address)',
      phone: '+91 124 438 9200',
      email: 'gurugram@samplecafirm.in',
      hours: 'Mon – Sat: 9:30 AM – 6:30 PM IST',
      mapQuery: 'DLF+Cyber+City+Gurugram',
    },
  ],

  seo: {
    siteUrl: 'https://yellowbrickinsurance-creator.github.io/ca-sample-website/',
    metaTitle: '[Sample CA Firm] & Associates | Chartered Accountants',
    metaDescription:
      'Informational website of a Chartered Accountancy firm covering statutory assurance, direct & indirect taxation, corporate compliance, knowledge centre, and statutory due dates.',
    analyticsId: '',
  },

  social: {
    linkedin: 'https://linkedin.com',
    twitter: '',
    youtube: '',
  },

  profileDownloadsCount: 0,
};
