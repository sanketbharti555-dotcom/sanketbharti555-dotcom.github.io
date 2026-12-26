export interface SocialLink {
  id: string;
  label: string;
  value: string;
  href: string;
  description: string;
}

export const contactInfo = {
  email: 'sanketbharti108@gmail.com',
  location: 'Gwalior, Madhya Pradesh, India',
  availability: 'Open to Operations, Technical Product Management, AI Workflow Automation & Digital Strategy roles or consulting collaborations.',
  responseTime: 'Typically responds within 24–48 hours.',
};

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sanket-bharti-599937225',
    href: 'https://www.linkedin.com/in/sanket-bharti-599937225/',
    description: 'Professional timeline, leadership updates, and network.',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/sanketbharti555-dotcom',
    href: 'https://github.com/sanketbharti555-dotcom',
    description: 'Open-source repositories, SaaS architecture, and automation backends.',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'sanketbharti108@gmail.com',
    href: 'mailto:sanketbharti108@gmail.com',
    description: 'Direct professional inquiries, roles, and project collaborations.',
  },
];
