import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tailor Your Resume to a Job Description',
  description: 'Compare your resume with a job description and improve it honestly.',
};

export default function TailorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
