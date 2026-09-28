import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'ResumeForge — Build a Resume That Fits the Job',
  description: 'Build an ATS-friendly resume, tailor it to a job, and download a professional PDF.',
  openGraph: {
    title: 'ResumeForge — Build a Resume That Fits the Job',
    description: 'Create an ATS-friendly resume, tailor it to a job description, and export a professional PDF.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'ResumeForge — Build a Resume That Fits the Job',
    description: 'Create an ATS-friendly resume, tailor it to a job description, and export a professional PDF.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><header className="site-header"><Link href="/" className="brand"><span className="brand-mark">✦</span> ResumeForge</Link><nav aria-label="Main navigation"><Link href="/builder">Builder</Link><Link href="/tailor">Tailor</Link><Link href="/privacy">Privacy</Link></nav><Link href="/builder" className="button small">Start building <span>→</span></Link></header>{children}<footer><div className="footer-inner"><span className="brand">✦ ResumeForge</span><span>Built for your next chapter.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link></div></div></footer></body></html>;
}
