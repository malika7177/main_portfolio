import "./App.css";

const info = {
  name: "Malika Djurayeva",
  intro:
  "Applicant to Software Engineering with a passion for technology, problem-solving, and innovation. I enjoy turning curiosity into real projects and exploring how technology can make people's lives easier.",

about: [
  "I’m Malika, a student from Namangan, Uzbekistan. I’m a curious and ambitious learner who enjoys exploring new ideas, developing practical skills, and challenging myself to learn beyond the classroom. I chose Software Engineering because I’m fascinated by the possibilities of technology and its potential to solve real-world problems and improve people's lives.",

  "My goal is to study Software Engineering at university, deepen my knowledge of technology, and eventually create meaningful solutions that have a positive impact on people's lives."
],
  facts: [
    ["School", "1"],
    ["Intended major", "Software Engineering"],
    ["Languages", "Uzbek, Russian, English, Tadjik, Turkish"],
  ],
  work: [
    { title: "Coaching", year: "2024", text: "https://coaching-pearl.vercel.app/" },
    { title: "Pero-travel", year: "2026", text: "https://pero-travel-theta.vercel.app/" },
    { title: "Hotel", year: "2025", text: "https://hotel-website-zeta-five.vercel.app/" },
    { title: "Architecture lesson", year: "2026", text: "https://malika7177.github.io/architecture" },
  ],
  skills: [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "Git & GitHub",
  "Computer Hardware & Architecture",
  "Computer Systems Fundamentals",
  "Problem-solving",
  "Critical thinking",
  "Leadership",
  "Public speaking",
  "Teamwork",
  "Teaching & Mentoring",
  "English (IELTS 7.5)"
],
  email: "malikadjrv@gmail.com",
  links: [
    ["Instagram", "#"],
    ["GitHub", "https://github.com/malika7177"],
    ["Resume (PDF)", "#"],
  ],
};


export default function Portfolio() {
  const firstName = info.name.split(" ")[0];
  return (
    <div className="pf">
      <div className="wrap">
        <nav>
          <a href="#top" className="brand serif">{firstName}</a>
          <div className="links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero" id="top">
          <div className="mono serif" aria-hidden="true">{firstName[0]}</div>
          <div>
            <h1>{info.name}</h1>
            <p>{info.intro}</p>
            <a className="btn" href="#work">See my work</a>
          </div>
        </header>

        <section id="about" className="about">
          <div><h2>About me</h2></div>
          <div>
            {info.about.map((t, i) => <p key={i}>{t}</p>)}
            <div className="facts">
              {info.facts.map(([k, v]) => (
                <div key={k}><span>{k}</span><span>{v}</span></div>
              ))}
            </div>
          </div>
        </section>

       <section id="work">
  <h2>Projects</h2>
  <div className="work">
    {info.work.map((w, i) => (
      <article key={i}>
        <h3>{w.title}</h3>
        <div className="when">{w.year}</div>
        <a
          href={w.text}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          View Project →
        </a>
      </article>
    ))}
  </div>
</section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {info.skills.map((s) => <span key={s}>{s}</span>)}
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Let’s talk</h2>
          <a className="mail serif" href={`mailto:${info.email}`}>{info.email}</a>
          <ul>
            {info.links.map(([label, url]) => (
              <li key={label}><a href={url}>{label}</a></li>
            ))}
          </ul>
        </section>

        <footer>© {new Date().getFullYear()} {firstName}</footer>
      </div>
    </div>
  );
}
