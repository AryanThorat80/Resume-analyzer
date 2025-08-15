import type { Route } from "./+types/home";
import Navbar from "../components/navbar";
import ResumeCard from "../components/resumeCard";
import { resumes } from "~/constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resume-analyzer" },
    { name: "description", content: "Smart Feedback For your dreem job" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-sectiion">
        <div className="page-heading py-16">
          <h1>Track Your Applications & Resumes</h1>
          <h2>Review your Submissions & get AI-powered feedback</h2>
        </div>
      {resumes.length > 0 &&
      <div className="resumes-section">
        {resumes.map((resume) =>
          <ResumeCard key={resume.id} resume={resume} />
        )}
      </div>}

    
    </section>
    
    
  </main>;
}
