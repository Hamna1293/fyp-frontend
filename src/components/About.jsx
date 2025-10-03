import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about">
      <h2>👩‍💻 About This Project</h2>
      <p>
        This project was built as a **Final Year Frontend Assignment** using React.js.
        It demonstrates key skills like:
      </p>
      <div className="about-cards">
        <div className="card">🎨 Styling with CSS</div>
        <div className="card">🧭 React Router Navigation</div>
        <div className="card">⚛️ Component-based structure</div>
      </div>
      <p>
        Designed to be simple yet elegant.
      </p>
    </section>
  );
}

export default About;
