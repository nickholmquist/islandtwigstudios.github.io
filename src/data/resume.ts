// Résumé content for /resume. Edit wording here, not in resume.astro.
//
// Tags on each bullet decide which views show it:
//   s = Customer Success, m = Leadership, o = Operations, w = Workfront & Fusion.
// The Full History view (all) shows every bullet.
//
// Public page rules: no phone or email, never "renewal(s)", no Chargebee-only
// account count, Adobe = "go-to SME for Workfront Proof" (never "global").

export type ViewKey = 'all' | 's' | 'm' | 'o' | 'w';
export type Tag = 's' | 'm' | 'o' | 'w';

export interface Stat {
	value: string;
	label: string;
}

export interface View {
	label: string; // tab label
	short: string; // tiny tag shown next to bullets in the Full History view
	compact: string; // tab label on phones
	title: string;
	summary: string;
	chips: string[];
	stats: Stat[]; // big numbers under the summary
}

export interface Job {
	id: string;
	title: string;
	co: string;
	dates: string[]; // one line per stint
	note?: string; // small badge next to the dates, e.g. "Rehired"
	path?: string; // title progression inside the company
	// Timeline bars, in decimal years (2021.58 = Aug 2021). null end = present.
	spans: [number, number | null][];
	intro: string;
	bullets: [string, string][];
	win?: [string, string];
}

export const ORDER: ViewKey[] = ['all', 's', 'm', 'o', 'w'];

// No email or phone on the public page (scam protection). LinkedIn only.
export const CONTACT = {
	linkedin: 'https://www.linkedin.com/in/nickholmquist/',
	location: 'Utah · Remote',
};

export const VIEWS: Record<ViewKey, View> = {
	all: {
		label: 'Full History',
		short: 'All',
		compact: 'All',
		title: 'Enterprise Customer Success · Support Leadership · Operations',
		summary:
			'Technical customer success professional with 10+ years in SaaS. I own enterprise customer relationships, have led a 15+ person support team across two countries, and build the processes, knowledge bases, and automations teams run on. Most recently the technical point of contact for enterprise accounts at Chargebee and for Fortune 500 clients at SyncPoint Digital.',
		chips: [
			'Enterprise Customer Success',
			'Technical Account Management',
			'Team Leadership',
			'Process Design',
			'Workflow Automation',
			'Workfront & Fusion',
			'Knowledge Management',
			'Integrations (REST APIs, Webhooks)',
			'AI Tooling',
		],
		stats: [
			{ value: '10+', label: 'years in SaaS' },
			{ value: '40+', label: 'enterprise accounts managed' },
			{ value: '15+', label: 'person team managed' },
			{ value: 'Top 3', label: 'support engineer worldwide' },
		],
	},
	s: {
		label: 'Customer Success',
		short: 'CS',
		compact: 'CS',
		title: 'Technical Account Manager · Enterprise Customer Success',
		summary:
			"Technical account manager and enterprise customer success professional with 10+ years in SaaS. At Chargebee, I owned the technical relationship for a book of enterprise accounts: auditing each customer's billing setup, driving adoption of the features that fit their workflows, and owning troubleshooting from first report to resolution. I work directly with CEOs and CFOs and translate technical problems into business terms. Before that, I was the go-to SME for Workfront Proof at Adobe, ranked top 3 support engineer worldwide with 95%+ CSAT.",
		chips: [
			'Technical Account Management',
			'Enterprise Customer Success',
			'Technical Audits & Discovery',
			'Feature Adoption',
			'Troubleshooting & Escalation',
			'Executive Communication',
			'Integrations',
			'User Access & Provisioning',
		],
		stats: [
			{ value: '40+', label: 'enterprise accounts managed' },
			{ value: 'Top 3', label: 'support engineer worldwide' },
			{ value: '95%+', label: 'CSAT' },
			{ value: '15–20', label: 'hours of client work automated monthly' },
		],
	},
	m: {
		label: 'Leadership',
		short: 'Lead',
		compact: 'Lead',
		title: 'Support & Customer Experience Leader',
		summary:
			"Support leader with 10+ years in SaaS. At Peek, I managed a 15+ person support team across the US and the Philippines, owning SLAs, CSAT, scheduling, time off, and hiring. I've built supervisor playbooks from scratch, coached teams through CSAT reviews, and trained new hires at Adobe. I lead by building clear processes people actually keep using, and some of mine are still in use seven years later.",
		chips: [
			'Team Leadership & Coaching',
			'SLA & CSAT Management',
			'Hiring',
			'Scheduling & Time Off',
			'Escalation Management',
			'Process Design',
			'Enablement & Training',
			'Cross-Functional Collaboration',
		],
		stats: [
			{ value: '15+', label: 'person team managed' },
			{ value: '2', label: 'countries, US and the Philippines' },
			{ value: '7 yrs', label: 'processes still in use' },
			{ value: '10+', label: 'years in SaaS' },
		],
	},
	o: {
		label: 'Operations',
		short: 'Ops',
		compact: 'Ops',
		title: 'Customer & Support Operations',
		summary:
			"Operations-minded customer success professional with 10+ years in SaaS who builds the systems teams run on: knowledge bases, escalation and intake processes, integrations, and automations. At four companies in a row, I've turned undocumented, manual work into lasting processes, including a bug and feature request process still in use nearly seven years later. Hands-on with Workfront Fusion, REST APIs, webhooks, and AI tooling in daily operations.",
		chips: [
			'Process Design',
			'Workflow Automation & Integrations',
			'Knowledge Management',
			'AI Tooling & Adoption',
			'Systems Access & Provisioning',
			'Requirements Gathering',
			'Data Quality & Reporting',
			'Technical Documentation',
		],
		stats: [
			{ value: '4', label: 'companies in a row' },
			{ value: '~7 yrs', label: 'process still in use' },
			{ value: '15–20', label: 'hours of manual work cut per month' },
			{ value: '10+', label: 'years in SaaS' },
		],
	},
	w: {
		label: 'Workfront & Fusion',
		short: 'WF',
		compact: 'Workfront',
		title: 'Workfront Implementation · Fusion Development & Automation',
		summary:
			'Workfront implementation consultant and former Adobe Workfront subject matter expert with about five years in the Workfront ecosystem and 10+ years in SaaS. I delivered Workfront implementations and Fusion integrations for Fortune 500 clients (Skechers, Hobby Lobby, Wedbush, SelectHealth) from discovery through deployment, connecting Workfront with Frame.io, AEM, and enterprise systems. At Adobe, I was the go-to SME for Workfront Proof and supported Workfront Fusion troubleshooting and builds, ranked top 3 support engineer worldwide with 95%+ CSAT. I turn what works into reusable blueprints, playbooks, and documentation.',
		chips: [
			'Workfront Solution Design & Configuration',
			'Workfront Fusion Integrations',
			'Templates, Forms, Queues & Reports',
			'Discovery & Requirements',
			'Content Supply Chain (Workfront, Proof, Frame.io)',
			'REST APIs, Webhooks & OAuth2',
			'SOWs & Scoping',
			'Playbooks & Documentation',
		],
		stats: [
			{ value: '~5 yrs', label: 'in the Workfront ecosystem' },
			{ value: '4', label: 'Fortune 500 clients led through discovery' },
			{ value: '15–20', label: 'hours of manual work cut per month' },
			{ value: 'Top 3', label: 'support engineer worldwide' },
		],
	},
};

export const JOBS: Job[] = [
	{
		id: 'chargebee',
		title: 'Enterprise Technical Success Manager',
		co: 'Chargebee',
		dates: ['Dec 2025 – Dec 2026'],
		spans: [[2025.92, 2026.92]],
		intro: "Technical point of contact for enterprise accounts on Chargebee's subscription billing platform.",
		bullets: [
			['s', "Ran technical audits of each customer's Chargebee setup to find underused capabilities (Receivables, Growth, Smart Dunning, Smart Payments) and recommended what genuinely fit their workflows"],
			['s', 'Coordinated feature setup from start to finish, bringing in the right internal teams and owning the process through go-live'],
			['s', 'Owned technical troubleshooting end to end, escalating to Product and Engineering with clear reproduction steps and business context'],
			['s', 'Worked directly with customer CEOs and CFOs, translating technical issues into finance terms, including QuickBooks and NetSuite sync issues'],
			['om', 'Restructured the department, team, and book-of-business workspaces in Notion used by ~35 TSMs worldwide'],
			['om', 'Became the go-to Notion subject matter expert for the Account Management and TSM teams'],
			['o', 'Built an automated ticket follow-up workflow between the 100+ person GTM organization and Engineering that routes responses back to the account owner'],
			['so', 'Used enterprise AI tooling (Claude connected to Slack, email, Notion, Drive, and internal data) in daily account work'],
		],
	},
	{
		id: 'syncpoint',
		title: 'Workfront Implementations Consultant & Fusion Developer (Contract)',
		co: 'SyncPoint Digital',
		dates: ['Mar 2025 – Apr 2026'],
		spans: [[2025.17, 2026.25]],
		intro: 'Workfront implementations and automation consulting for Fortune 500 clients, from discovery through deployment.',
		bullets: [
			['sow', 'Led discovery with client stakeholders (Skechers, Hobby Lobby, Wedbush, SelectHealth) to document requirements and design workflow automation'],
			['s', 'Worked with client CEOs, CFOs, and CMOs, translating technical work into business outcomes'],
			['ow', 'Designed and deployed custom Workfront Fusion integrations connecting Frame.io and enterprise systems via REST APIs and webhooks'],
			['ow', 'Built a webhook-driven AEM to Workfront integration for a Fortune 500 retailer, consolidating asset metadata to power an executive reporting dashboard'],
			['ow', 'Automated risk review and e-signature workflows (Adobe Sign, DocuSign) for a financial services firm'],
			['ow', 'Supported the Workfront lead building and fixing templates, custom forms, layouts, queues, and reports'],
			['ow', 'Scoped NetSuite and Frame.io integrations and created a lift-estimation framework leadership adopted for client scoping'],
			['ow', 'Wrote Statements of Work defining scope, deliverables, timelines, and success criteria'],
			['ow', 'Standardized OAuth2 authentication patterns and documentation across client Fusion instances'],
			['ow', 'Started a reusable library of Workfront Fusion blueprints to speed up client builds'],
		],
		win: ['sow', 'Built a Frame.io to Workfront integration for Skechers that automated project creation and comment-to-task workflows, eliminating 15–20 hours of manual work per month.'],
	},
	{
		id: 'adobe',
		title: 'Technical Support Engineer II & Subject Matter Expert',
		co: 'Adobe',
		dates: ['Aug 2021 – Aug 2024', 'May 2025 – Nov 2025'],
		note: 'Rehired',
		spans: [[2021.58, 2024.58], [2025.33, 2025.92]],
		intro: 'Go-to SME for Workfront Proof; supported Workfront Fusion troubleshooting and builds for enterprise customers.',
		bullets: [
			['smow', 'Ranked top 3 support engineer worldwide while keeping 95%+ CSAT across thousands of enterprise interactions'],
			['sw', 'Supported customer onboarding and feature setup for Workfront Proof and Fusion'],
			['w', 'Regularly built and fixed Workfront templates, custom forms, and reports for enterprise customers'],
			['omw', 'Built the Workfront Proof knowledge base used by a 40-person support team across two regions, using Scribe for step-by-step process docs'],
			['ow', 'Built Fusion automations for customer follow-up, cutting manual work for the support team'],
			['ow', 'Built a custom Google Chrome extension to streamline internal support workflows'],
			['sow', 'Managed user access and provisioning daily through the Adobe Admin Console, including login and two-factor setup'],
			['sow', 'Partnered with Product and Engineering on escalations, customer feedback, and pre-release feature validation'],
			['m', 'Trained and mentored new hires on troubleshooting, integrations, and customer communication'],
			['o', "Helped gather requirements for the support team's move from Salesforce to Microsoft Dynamics"],
		],
	},
	{
		id: 'vanta',
		title: 'Technical Support Specialist',
		co: 'Vanta',
		dates: ['Aug 2024 – Mar 2025'],
		spans: [[2024.58, 2025.17]],
		intro: "Technical support for enterprise customers on Vanta's trust management and compliance automation platform.",
		bullets: [
			['s', 'Supported enterprise customers by email, screen share, and chat within SLAs, owning complex technical cases through resolution'],
			['so', 'Helped customers with security questionnaires, compliance framework implementations, and platform integrations'],
			['so', 'Troubleshot cloud provider integrations (AWS, Azure, GCP) and API connections, using Datadog logs to find root causes'],
			['s', 'Served as a technical point of contact for Premium Support customers with enhanced SLAs'],
			['o', 'Built reproducible test cases and escalated validated bugs to Product and Engineering, keeping customers updated through the fix'],
			['o', 'Contributed to internal and customer-facing documentation and the knowledge base, and tracked issue trends in the support CRM'],
			['m', 'Shared fixes and workarounds with the team in daily troubleshooting and knowledge-sharing sessions'],
		],
	},
	{
		id: 'peek',
		title: 'Technical Support Team Lead & QA Engineer',
		co: 'Peek',
		dates: ['Oct 2018 – Aug 2021'],
		spans: [[2018.75, 2021.58]],
		intro: 'Led technical support operations and QA processes at a ~200-person startup.',
		bullets: [
			['mo', 'Managed a 15+ person support team across the US and the Philippines, owning SLAs, CSAT, scheduling, and hiring'],
			['m', 'Ran team meetings and stats reviews, and coached the team on SLA and CSAT, including CSAT reviews'],
			['mo', 'Managed time off and rolled out a new time-off system for the team'],
			['m', 'Owned hiring for the support team'],
			['smo', 'Redesigned the feature request and bug reporting processes used by ~100 Sales and CX staff and a 30-person support team; both are still in use nearly seven years later'],
			['o', 'Built the internal knowledge bases for Support and QA Engineering, including a QA hub with backlog dashboards, checklists, and links to every test environment'],
			['o', 'Contributed to the projects leading up to the Intercom to Zendesk migration'],
			['s', 'Maintained 100% CSAT for 5 consecutive months while ranking as top case closer'],
		],
		win: ['smo', 'Contributed to a National Stevie Award for Support Excellence.'],
	},
	{
		id: 'stampin-up',
		title: 'Supervisor',
		co: "Stampin' Up!",
		dates: ['Oct 2013 – Oct 2018'],
		path: 'Bilingual Customer Service Rep → Team Lead & Sr. Support → Customer Success Manager → Supervisor',
		spans: [[2013.75, 2018.75]],
		intro: '',
		bullets: [
			['mo', "Built the supervisor team's first documentation from scratch (escalation playbook, systems and access guide, templates for 1:1s, team meetings, and write-ups), later used to onboard 2 new supervisors"],
			['mo', "Rebuilt the team's broken performance-tracking spreadsheet so it reported call volume, CSAT, and other KPIs correctly"],
			['s', 'As Customer Success Manager, met with business-minded Partners to set growth goals, weigh their options, and build action plans'],
			['s', 'Handled inbound calls and email in English and Spanish, and served as a resource agent for escalations from other reps'],
		],
	},
];

export const SKILLS: [string, string][] = [
	['Platforms', 'Chargebee, Workfront, Workfront Fusion, Workfront Proof, Frame.io, Adobe Experience Manager (familiar), Adobe Admin Console, Notion, Salesforce, Zendesk, Intercom, Jira, Confluence, TestRail, Scribe, n8n, Slack, Google Workspace, Excel'],
	['AI tools', 'Claude (enterprise, with Slack, Notion, Drive, and BigQuery connections), Notion AI'],
	['Technical', 'REST APIs, webhooks, OAuth2, HTML, CSS, SQL, JSON (basic), Swift (basic)'],
	['Certifications', 'Adobe Workfront Core Developer, Google UX Design, SQL Fundamentals, Programming Foundations: Software Testing/QA'],
	['Honors', 'National Stevie Award for Support Excellence (team, Peek), Utah state flag redesign honoree (1 of 70), Eagle Scout'],
	['Languages', 'English, Spanish (fluent)'],
];

export const show = (tags: string, v: ViewKey) => v === 'all' || tags.includes(v);
