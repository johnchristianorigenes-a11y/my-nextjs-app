
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <main className={darkMode ? "portfolio dark" : "portfolio"}>
      <nav className="navbar">
        <Link href="/" className="logo">ORIGENES.</Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hello, I'm <span>John Christian</span> Origenes.
          </h1>

          <h2>BSIT Student & Aspiring Developer</h2>

          <p className="description">
            I'm passionate about technology, programming,
            and creating meaningful digital experiences.
            This is my personal space where I share a little
            about myself and my journey in IT.
          </p>

          <div className="hero-buttons">
            <Link href="/profile" className="btn primary">
              Explore My Profile
            </Link>

            <Link href="/contact" className="btn secondary">
              Contact Me
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <img
             src="/profile.png"
             alt="John Christian Origenes"
             style={{
              width: "130px",
              height: "130px",
              objectFix: "cover",
              objectPosition: "center",
              borderRadius: "50%",
              display: "block",
              margin: "0 auto 27px",
             }}
             />
             
          <h3>John Christian Origenes</h3>
          <p>Information Technology Student</p>
          <span>Holy Cross of Davao College</span>
        </div>
      </section>

      <section className="about">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>Learning. Creating. Improving.</h2>
        <p>
          I believe that every project is an opportunity
          to learn something new. I'm currently developing
          my skills in programming and web development.
        </p>
      </section>

      <footer>
        <p>© 2026 John Christian Origenes. All rights reserved.</p>
      </footer>
    </main>
  );
}
