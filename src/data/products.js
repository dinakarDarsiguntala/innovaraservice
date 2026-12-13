/**
 * Complete 10-product catalog for Innovara Service.
 * Categories:
 *  - productivity: Productivity & SaaS
 *  - cloud: Cloud & Infrastructure
 *  - security: Security, Backup & Identity
 */
export const productCategories = [
  { id: 'all', label: 'All 10 Solutions' },
  { id: 'productivity', label: 'Productivity & Business Apps' },
  { id: 'cloud', label: 'Cloud & Servers' },
  { id: 'security', label: 'Security, Backup & Identity' },
];

export const products = [
  {
    id: 'google-workspace',
    image: '/images/products/google-workspace.jpg',
    number: '01',
    name: 'Google Workspace',
    headline: 'AI-Powered Business Email & Real-Time Team Collaboration',
    shortTag: 'AI-First Collaboration',
    category: 'productivity',
    categoryLabel: 'Productivity & Business Apps',
    accent: '#2563eb',
    badge: 'Most Popular',
    summary:
      'Enterprise Gmail, Drive, Meet, Docs, and Gemini AI collaboration deployed with zero-downtime migration and policy governance.',
    highlights: [
      'Custom domain business email with 99.9% uptime SLA',
      'Zero-downtime mailbox & Drive migration from legacy hosts',
      'DLP, Vault archiving, and endpoint security policies',
      'Gemini for Google Workspace rollout & team enablement',
    ],
    customerBenefit:
      'Boost team productivity and eliminate email downtime with unified cloud collaboration and built-in AI.',
    idealFor: 'Growing startups, distributed teams, and digital-first enterprises',
  },
  {
    id: 'microsoft-365',
    image: '/images/products/microsoft-365.jpg',
    number: '02',
    name: 'Microsoft 365',
    headline: 'Complete Enterprise Workplace Suite with Endpoint Governance',
    shortTag: 'Enterprise Workplace Suite',
    category: 'productivity',
    categoryLabel: 'Productivity & Business Apps',
    accent: '#2563eb',
    badge: 'Enterprise Standard',
    summary:
      'Complete Office apps, Exchange Online, Microsoft Teams, SharePoint, Intune MDM, and Microsoft Defender licensing & management.',
    highlights: [
      'Right-sized licensing across Business Basic, Standard, Premium & E3/E5',
      'Exchange Online hybrid or full cloud cutover migration',
      'Microsoft Intune device compliance & Conditional Access',
      'Teams Voice, SharePoint intranet, and Copilot readiness',
    ],
    customerBenefit:
      'Reduce license waste while equipping hybrid teams with familiar desktop apps and enterprise-grade compliance.',
    idealFor: 'Mid-market & large enterprises needing desktop + cloud governance',
  },
  {
    id: 'cloud-server',
    image: '/images/products/cloud-server.jpg',
    number: '03',
    name: 'Cloud Server',
    headline: 'High-Availability NVMe Compute for Mission-Critical Apps',
    shortTag: 'High-Availability Compute',
    category: 'cloud',
    categoryLabel: 'Cloud & Servers',
    accent: '#2563eb',
    badge: '99.99% Uptime SLA',
    summary:
      'Dedicated cloud servers, enterprise VPS, hosted private clouds, and NVMe-backed compute tailored for ERP, Tally, CRM, and web workloads.',
    highlights: [
      'NVMe SSD storage with automated snapshots and scalable vCPU/RAM',
      'Dedicated Windows & Linux server provisioning with root control',
      '24/7 proactive server monitoring, patching, and firewall hardening',
      'Hosted Tally, SAP B1, and line-of-business application environments',
    ],
    customerBenefit:
      'Keep ERPs and business apps fast, predictable, and always online without on-premise hardware maintenance.',
    idealFor: 'Businesses migrating on-prem servers or hosting critical ERPs',
  },
  {
    id: 'zoho',
    image: '/images/products/zoho.jpg',
    number: '04',
    name: 'Zoho',
    headline: 'Unified Business OS for Email, CRM, Finance & HR',
    shortTag: 'Unified Business OS',
    category: 'productivity',
    categoryLabel: 'Productivity & Business Apps',
    accent: '#2563eb',
    badge: 'Cost-Effective Suite',
    summary:
      'End-to-end Zoho Workplace, Zoho CRM, Zoho Books, Zoho People, and Zoho One implementation, workflow automation, and support.',
    highlights: [
      'Zoho Mail & Workplace setup with SPF/DKIM/DMARC authentication',
      'Zoho CRM pipeline customization, lead routing, and automation',
      'Zoho Books GST-ready accounting and Zoho People HR onboarding',
      'Data import from spreadsheets, legacy CRMs, and mail servers',
    ],
    customerBenefit:
      'Consolidate fragmented SaaS tools into one automated platform that lowers per-user software spend.',
    idealFor: 'SMBs and sales-driven organizations unifying email, CRM & finance',
  },
  {
    id: 'aws',
    image: '/images/products/aws.jpg',
    number: '05',
    name: 'AWS',
    headline: 'Well-Architected AWS Infrastructure & FinOps Management',
    shortTag: 'Amazon Web Services',
    category: 'cloud',
    categoryLabel: 'Cloud & Servers',
    accent: '#2563eb',
    badge: 'Well-Architected',
    summary:
      'Scalable AWS architecture across EC2, RDS, S3, EKS, and CloudFront with FinOps cost optimization and 24/7 managed operations.',
    highlights: [
      'AWS Landing Zone, VPC network segmentation, and IAM best practices',
      'Lift-and-shift or containerized workloads on ECS / EKS',
      'Automated S3 lifecycle policies, CloudWatch alerts, and RDS backups',
      'FinOps billing reviews to eliminate idle cloud spend',
    ],
    customerBenefit:
      'Scale workloads reliably under traffic spikes while cutting wasted cloud spend through continuous FinOps tuning.',
    idealFor: 'SaaS builders, e-commerce platforms, and high-traffic workloads',
  },
  {
    id: 'azure',
    image: '/images/products/azure.jpg',
    number: '06',
    name: 'Microsoft Azure',
    headline: 'Seamless Hybrid Cloud & Virtual Desktop Modernization',
    shortTag: 'Hybrid & Enterprise Cloud',
    category: 'cloud',
    categoryLabel: 'Cloud & Servers',
    accent: '#2563eb',
    badge: 'Hybrid Ready',
    summary:
      'Enterprise Azure Virtual Machines, Azure Virtual Desktop (AVD), Entra ID integration, AKS, and hybrid datacenter modernization.',
    highlights: [
      'Seamless Active Directory & Microsoft 365 Entra ID integration',
      'Azure Virtual Desktop (AVD) for secure remote workforce access',
      'Azure Site Recovery, ExpressRoute/VPN, and SQL Managed Instance',
      'Azure Cost Management & Reserved Instance optimization',
    ],
    customerBenefit:
      'Extend your Active Directory and remote desktops securely to the cloud with lower licensing and compute costs.',
    idealFor: 'Microsoft-centric organizations modernizing servers & remote VDI',
  },
  {
    id: 'cyber-secure',
    image: '/images/products/cyber-secure.jpg',
    number: '07',
    name: 'Cyber Secure',
    headline: 'Proactive Zero-Trust Defense Against Modern Threats',
    shortTag: 'Zero-Trust Defense',
    category: 'security',
    categoryLabel: 'Security, Backup & Identity',
    accent: '#2563eb',
    badge: '24/7 SOC Ready',
    summary:
      'Multi-layered cybersecurity covering EDR/XDR endpoint protection, email threat defense, next-gen firewalls, VAPT, and compliance posture.',
    highlights: [
      'Managed Endpoint Detection & Response (EDR/XDR) across laptops & servers',
      'Advanced phishing, spoofing & ransomware email gateway protection',
      'Vulnerability Assessment & Penetration Testing (VAPT) with remediation',
      'ISO 27001, SOC 2 & DPDP security readiness consulting',
    ],
    customerBenefit:
      'Stop phishing, malware, and lateral threats early while accelerating audit readiness for ISO 27001 and SOC 2.',
    idealFor: 'Regulated industries, fintech, healthcare & security-conscious teams',
  },
  {
    id: 'acronis-backup',
    image: '/images/products/acronis-backup.jpg',
    number: '08',
    name: 'Acronis Backup Services',
    headline: 'Immutable Cloud Backups & Rapid Ransomware Recovery',
    shortTag: 'Cyber Protect & DR',
    category: 'security',
    categoryLabel: 'Security, Backup & Identity',
    accent: '#2563eb',
    badge: 'Ransomware Shield',
    summary:
      'Acronis Cyber Protect Cloud delivering immutable image-level backups, AI anti-ransomware, and instant disaster recovery for endpoints & M365/Workspace.',
    highlights: [
      'Immutable off-site cloud backups preventing ransomware encryption',
      'Full-system image backup for physical servers, VMs, and endpoints',
      'Cloud-to-cloud backup for Microsoft 365 & Google Workspace mailboxes',
      'Rapid granular file recovery & bare-metal disaster recovery testing',
    ],
    customerBenefit:
      'Guarantee fast business continuity with tamper-proof backups that recover servers and mailboxes in minutes.',
    idealFor: 'Any business needing guaranteed RPO/RTO data protection',
  },
  {
    id: 'jumpcloud',
    image: '/images/products/jumpcloud.jpg',
    number: '09',
    name: 'JumpCloud',
    headline: 'Unified Cloud Directory, SSO & Cross-OS Device Control',
    shortTag: 'Open Directory & SSO',
    category: 'security',
    categoryLabel: 'Security, Backup & Identity',
    accent: '#2563eb',
    badge: 'Cross-Platform MDM',
    summary:
      'Unified cloud directory platform providing SSO, MFA, RADIUS, and cross-platform device management across Windows, macOS, and Linux.',
    highlights: [
      'Single Sign-On (SSO) & adaptive MFA across SaaS and cloud apps',
      'Unified OS patch & policy management for Windows, Mac & Linux',
      'Automated onboarding/offboarding linked to HR & Workspace/M365',
      'Passwordless authentication and Zero-Trust conditional device checks',
    ],
    customerBenefit:
      'Secure every employee login and manage Windows, Mac, and Linux fleets from one cloud console without on-prem AD.',
    idealFor: 'Hybrid-OS engineering teams replacing legacy on-prem Active Directory',
  },
  {
    id: 'gcp',
    image: '/images/products/gcp.jpg',
    number: '10',
    name: 'GCP',
    headline: 'Cloud-Native Kubernetes, BigQuery Analytics & Vertex AI',
    shortTag: 'Google Cloud Platform',
    category: 'cloud',
    categoryLabel: 'Cloud & Servers',
    accent: '#2563eb',
    badge: 'Data & AI Cloud',
    summary:
      'Google Cloud architecture spanning Compute Engine, GKE, BigQuery analytics, Cloud Run, Cloud Armor, and Vertex AI solutions.',
    highlights: [
      'GCP organization hierarchy, Cloud IAM, and VPC Service Controls',
      'Scalable Compute Engine, Cloud Run & Google Kubernetes Engine (GKE)',
      'BigQuery data warehousing and Vertex AI enterprise enablement',
      'Consolidated INR/USD billing support & architecture optimization',
    ],
    customerBenefit:
      'Turn raw operational data into real-time analytics and AI workflows with secure, auto-scaling cloud architecture.',
    idealFor: 'Data-driven enterprises, analytics teams & cloud-native apps',
  },

];
