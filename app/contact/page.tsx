'use client';

import { useState, type FormEvent } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return <main className="page-wrap"><div className="eyebrow">Get in touch</div><h1>We&apos;re listening.</h1><p>Have a question, found a bug, or have an idea? We&apos;d love to hear from you.</p>{sent ? <div className="panel" role="status"><h2>Thanks for reaching out.</h2><p>Your message is ready to send. Email us directly at hello@resumeforge.example.</p></div> : <form className="panel" style={{maxWidth:600}} onSubmit={submit}><div className="field"><label htmlFor="email">Your email</label><input id="email" type="email" name="email" required /></div><div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" required /></div><button className="button" type="submit">Send message →</button></form>}</main>;
}
