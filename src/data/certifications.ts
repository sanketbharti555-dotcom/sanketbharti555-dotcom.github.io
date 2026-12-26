export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  mode: string;
  category: string;
  summary: string;
  verificationUrl?: string;
  credentialNote: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'market-mavericks-2k26',
    title: 'Market Mavericks — IGNITRON 2K26 (National Level Tech Fest)',
    issuer: 'GM University',
    date: 'December 2026',
    mode: 'Virtual',
    category: 'Strategy & Marketing Competition',
    summary:
      'Participated in Market Mavericks at IGNITRON 2K26, a national-level tech fest event focused on market strategy, analytical thinking, and practical business problem solving.',
    credentialNote: 'Public verification link can be attached directly in src/data/certifications.ts once published.',
  },
];
