export const kb = [
  { id:'billing', cat:'Billing', title:'Changing or updating your billing plan', keywords:['billing','plan','upgrade','downgrade','change plan','subscription','pricing','seats','invoice'],
    body:'You can change your plan from Settings → Billing → Plan. Upgrades take effect immediately and are prorated for the current cycle; downgrades take effect at the start of your next billing cycle. Seat changes follow the same proration rule.' },
  { id:'password', cat:'Account', title:'Resetting your account password', keywords:['password','reset','forgot','login','locked out','sign in','can\'t log in'],
    body:'From the sign-in page, select "Forgot password" and enter your work email. You\'ll receive a reset link valid for 30 minutes. If SSO is enabled for your workspace, password reset is managed by your identity provider instead.' },
  { id:'slack', cat:'Integrations', title:'Connecting Slack to NimbusDesk', keywords:['slack','notification','integration','channel','connect slack'],
    body:'Go to Settings → Integrations → Slack and authorize the NimbusDesk app for your workspace. Choose a default channel for ticket notifications; you can add per-team channel overrides afterward.' },
  { id:'jira', cat:'Integrations', title:'Connecting Jira to NimbusDesk', keywords:['jira','integration','ticket sync','issue','connect jira','atlassian'],
    body:'Under Settings → Integrations → Jira, authenticate with your Atlassian account and map a NimbusDesk queue to a Jira project. Ticket status changes sync in both directions every five minutes.' },
  { id:'sso', cat:'Security', title:'Configuring SAML single sign-on (SSO)', keywords:['saml','sso','single sign-on','identity provider','okta','azure ad','security'],
    body:'SAML SSO is available on the Business and Enterprise plans. Under Settings → Security → SSO, upload your identity provider metadata and map at least one admin email domain before enforcing SSO workspace-wide.' },
  { id:'refunds', cat:'Billing', title:'Refund policy and how to request one', keywords:['refund','money back','charged','billing dispute','cancel and refund'],
    body:'Annual plans are eligible for a prorated refund within 14 days of renewal. Monthly plans are non-refundable for the current cycle but can be cancelled to prevent future charges. Refund requests outside policy are reviewed case-by-case by billing support.' },
  { id:'export', cat:'Data', title:'Exporting your data and retention policy', keywords:['export','data export','retention','download data','offboarding','delete data','gdpr'],
    body:'You can export tickets, articles, and analytics as CSV from Settings → Data → Export. Exported data is retained in our system for 90 days after workspace cancellation, after which it is permanently deleted.' },
];

export const sensitivePatterns = [
  'delete my account', 'delete account', 'legal', 'lawsuit', 'sue', 'gdpr request', 'data breach',
  'security breach', 'hacked', 'unauthorized charge', 'fraud', 'compliance audit', 'subpoena'
];

export const gapTopics = [
  { q: 'Can we get a custom SLA for our enterprise contract?', n: 14 },
  { q: 'Why did our API rate limit change after the last release?', n: 9 },
  { q: 'Do you support on-premise deployment?', n: 6 },
  { q: 'How do I migrate custom fields from our old helpdesk?', n: 5 },
];

let ticketCounter = 4000;
export function mkTicket(q, conf, reason, status, agent){
  ticketCounter++;
  return { id: 'TCK-' + ticketCounter, q, conf, reason, status, agent, date: new Date().toISOString() };
}

export const initialQueue = [
  mkTicket('Is there a way to bulk-transfer ticket ownership between two departing employees?', 54, 'Below confidence threshold', 'progress', 'D. Alvarez'),
  mkTicket('We were double-charged this month, need it reversed today.', 61, 'Sensitive billing dispute', 'open', '—'),
  mkTicket('Our SSO login started failing for half the team after an IdP cert rotation.', 47, 'Below confidence threshold', 'resolved', 'K. Osei'),
];

export const demoAccounts = [
  { email: 'priya@brightline.io', name: 'Priya Nataraj', company: 'Brightline Logistics', role: 'Customer (End User)' },
  { email: 'agent@nimbusdesk.io', name: 'Jordan Blake', company: 'NimbusDesk (Internal)', role: 'Support Agent' },
  { email: 'lead@nimbusdesk.io', name: 'Morgan Reyes', company: 'NimbusDesk (Internal)', role: 'Support Team Lead' },
  { email: 'admin@nimbusdesk.io', name: 'Sam Okafor', company: 'NimbusDesk (Internal)', role: 'Admin' },
];

// Helper array of whitelisted emails for sign‑in
export const allowedEmails = demoAccounts.map(a => a.email);
