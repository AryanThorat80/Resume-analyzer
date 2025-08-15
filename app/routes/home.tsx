import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resume-analyzer" },
    { name: "description", content: "Smart Feedback For your dreem job" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <section className="main-sectiion">
      <div className="page-heading">
        <h1>Track Your Applications And Resumes</h1>
        <h2>Review your Submissions and get AI-powered feedback</h2>
      </div>
    </section>
  </main>;
}
