import type { Metadata } from "next";
import { ResumeSheet } from "@/components/apps/ResumeSheet";
import { profile } from "@/data/profile";
import "@/styles/career.css";
import "@/styles/resume-page.css";

export const metadata: Metadata = {
  title: "Resume | Furqan Khan",
  description:
    "Download or read the resume of Furqan Khan, a full-stack developer in Dubai with an MCA and experience across React, Next.js, Node.js, and AI automation.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Furqan Khan",
    description:
      "Full-stack developer in Dubai. React, Next.js, Node.js, and AI automation.",
    url: "/resume",
    type: "profile",
  },
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <header className="resume-page__bar">
        <a className="resume-page__back" href="/">
          <span aria-hidden="true">&larr;</span> PortfolioOS
        </a>
        <div className="resume-page__actions">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="resume-page__download"
            href="/furqan-khan-resume.pdf"
            download
          >
            Download PDF
          </a>
        </div>
      </header>

      <div className="resume-page__sheet">
        <ResumeSheet />
      </div>

      <footer className="resume-page__foot">
        <p>
          {profile.availability} The fastest way to reach me is{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </footer>
    </main>
  );
}
