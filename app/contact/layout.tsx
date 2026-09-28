import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact · ResumeForge',
  description: 'Contact the ResumeForge team.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
