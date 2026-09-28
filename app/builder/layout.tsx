import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Resume Builder for Students and Freshers',
  description: 'Create a clean, ATS-friendly resume and export it as a professional PDF.',
};

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
