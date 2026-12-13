:root {
  --bg: #08111f;
  --surface: #101e31;
  --surface-2: #14263d;
  --text: #f4f7fc;
  --muted: #a8b6ca;
  --blue: #78adff;
  --cyan: #69d8ee;
  --border: rgba(255,255,255,.10);
  --radius: 18px;
  --shadow: 0 20px 60px rgba(0,0,0,.25);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: "DM Sans", sans-serif;
  line-height: 1.7;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

.container {
  width: min(1120px, 90%);
  margin-inline: auto;
}

.section {
  padding: 105px 0;
  position: relative;
}

.section-alt {
  background: rgba(255,255,255,.025);
  border-top: 1px solid rgba(255,255,255,.035);
  border-bottom: 1px solid rgba(255,255,255,.035);
}

.page-glow {
  position: fixed;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  filter: blur(120px);
  opacity: .13;
  pointer-events: none;
  z-index: -1;
}

.glow-one {
  background: #2678ff;
  top: 5%;
  left: -200px;
}

.glow-two {
  background: #16b9d4;
  right: -220px;
  top: 55%;
}

.gradient-text {
  background: linear-gradient(100deg, var(--blue), var(--cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(8,17,31,.86);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--border);
}

.navbar {
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: "Outfit", sans-serif;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.logo span {
  color: var(--blue);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 25px;
}

.nav-links a {
  font-size: .88rem;
  color: var(--muted);
  transition: color .25s;
}

.nav-links a:hover {
  color: var(--blue);
}

.nav-links .nav-contact {
  border: 1px solid rgba(120,173,255,.45);
  padding: 9px 16px;
  border-radius: 30px;
  color: var(--text);
}

.menu-toggle {
  display: none;
  border: 0;
  color: var(--text);
  background: transparent;
  font-size: 1.35rem;
  cursor: pointer;
}

.hero {
  min-height: 650px;
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  align-items: center;
  gap: 65px;
}

.eyebrow {
  color: var(--blue);
  font-size: .76rem;
  letter-spacing: 2px;
  font-weight: 700;
  margin-bottom: 16px;
}

.status-dot, .caption-mark {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #57d99a;
  margin-right: 8px;
  box-shadow: 0 0 12px #57d99a;
}

.hero h1 {
  font-family: "Outfit", sans-serif;
  font-size: clamp(3.3rem, 7vw, 5.6rem);
  line-height: 1.04;
  letter-spacing: -2px;
}

.typing-line {
  font-family: "Outfit", sans-serif;
  font-size: clamp(1.2rem, 3vw, 1.7rem);
  margin-top: 20px;
}

#typing-text {
  color: var(--blue);
}

.cursor {
  color: var(--cyan);
  animation: blink .8s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.hero-description {
  color: var(--muted);
  max-width: 540px;
  margin: 20px 0 28px;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
}

.button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 13px 21px;
  border-radius: 10px;
  font-weight: 700;
  font-size: .9rem;
  transition: transform .25s, box-shadow .25s, background .25s;
}

.button:hover {
  transform: translateY(-3px);
}

.button-primary {
  color: #07111e;
  background: linear-gradient(110deg, var(--blue), var(--cyan));
  box-shadow: 0 8px 28px rgba(83,164,255,.18);
}

.button-primary:hover {
  box-shadow: 0 12px 35px rgba(83,164,255,.3);
}

.button-outline {
  border: 1px solid var(--border);
  color: var(--text);
}

.button-outline:hover {
  border-color: var(--blue);
}

.social-links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hero-socials {
  margin-top: 32px;
}

.social-links a {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--muted);
  font-size: 1rem;
  transition: .25s;
}

.social-links a:hover {
  color: var(--blue);
  border-color: var(--blue);
  background: rgba(120,173,255,.1);
  transform: translateY(-4px);
}

.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  padding: 20px;
}

.portrait-frame {
  position: relative;
  width: min(100%, 365px);
  padding: 12px;
  border: 1px solid rgba(120,173,255,.4);
  border-radius: 25px;
  background: linear-gradient(145deg, rgba(120,173,255,.16), rgba(105,216,238,.04));
  box-shadow: var(--shadow), 0 0 55px rgba(65,137,255,.12);
}

.portrait-frame img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 35%;
  border-radius: 17px;
  background: var(--surface);
}

.portrait-caption {
  position: absolute;
  left: 25px;
  right: 25px;
  bottom: 25px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 15px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 12px;
  background: rgba(8,17,31,.82);
  backdrop-filter: blur(12px);
}

.portrait-caption strong, .portrait-caption small {
  display: block;
}

.portrait-caption small {
  color: var(--muted);
  font-size: .75rem;
}

.floating-tag {
  position: absolute;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  box-shadow: var(--shadow);
  font-size: .8rem;
  color: var(--text);
  animation: float 4s ease-in-out infinite;
}

.floating-tag i {
  color: var(--blue);
  margin-right: 7px;
}

.tag-top {
  top: 10%;
  right: -4%;
}

.tag-bottom {
  bottom: 13%;
  left: -5%;
  animation-delay: -2s;
}

@keyframes float {
  50% { transform: translateY(-10px); }
}

.section-heading {
  max-width: 650px;
  margin: 0 auto 48px;
  text-align: center;
}

.section-heading h2, .contact-panel h2 {
  font-family: "Outfit", sans-serif;
  font-size: clamp(2.1rem, 5vw, 3.2rem);
  line-height: 1.2;
  margin-bottom: 13px;
}

.section-heading > p:last-child, .contact-panel > p:not(.eyebrow) {
  color: var(--muted);
}

.about-grid, .experience-grid, .project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.glass-card {
  background: linear-gradient(145deg, rgba(20,38,61,.92), rgba(14,27,44,.92));
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 12px 35px rgba(0,0,0,.12);
  transition: transform .3s, border-color .3s;
}

.glass-card:hover {
  transform: translateY(-6px);
  border-color: rgba(120,173,255,.42);
}

.about-card, .experience-card, .project-card {
  padding: 27px;
}

.card-icon, .achievement-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: rgba(120,173,255,.12);
  color: var(--blue);
  font-size: 1.2rem;
  margin-bottom: 20px;
}

.about-card h3, .experience-card h3, .project-card h3,
.education-card h3, .cricket-card h3 {
  font-family: "Outfit", sans-serif;
  font-size: 1.25rem;
  margin-bottom: 10px;
}

.about-card p, .experience-card p, .project-card p,
.education-card p, .cricket-card p, .achievement-card p {
  color: var(--muted);
  font-size: .93rem;
}

.education-card {
  max-width: 760px;
  margin: 0 auto 35px;
  padding: 30px;
  display: flex;
  align-items: flex-start;
  gap: 22px;
}

.timeline-icon {
  flex: 0 0 55px;
  height: 55px;
  display: grid;
  place-items: center;
  border-radius: 15px;
  background: rgba(120,173,255,.13);
  color: var(--blue);
  font-size: 1.4rem;
}

.small-label {
  display: block;
  color: var(--blue);
  font-size: .7rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 7px;
}

.accent-text {
  color: var(--cyan) !important;
  font-weight: 600;
}

.muted {
  margin-top: 8px;
}

.interest-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
}

.interest-item {
  padding: 19px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: rgba(16,30,49,.65);
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--muted);
  transition: .25s;
}

.interest-item i {
  color: var(--blue);
  font-size: 1.15rem;
}

.interest-item:hover {
  border-color: var(--blue);
  color: var(--text);
  transform: translateY(-3px);
}

.experience-card .small-label {
  margin-top: 3px;
}

.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 23px;
}

.project-top > i {
  color: var(--blue);
  font-size: 1.5rem;
}

.project-status {
  display: inline-block;
  color: var(--cyan);
  background: rgba(105,216,238,.1);
  border: 1px solid rgba(105,216,238,.2);
  border-radius: 30px;
  padding: 4px 10px;
  font-size: .7rem;
  font-weight: 700;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 20px;
}

.project-tags span {
  padding: 5px 9px;
  border-radius: 6px;
  color: var(--muted);
  background: rgba(255,255,255,.06);
  font-size: .72rem;
}

.section-note {
  color: var(--muted);
  text-align: center;
  font-size: .8rem;
  margin-top: 23px;
}

.achievement-list {
  max-width: 820px;
  margin: auto;
  display: grid;
  gap: 16px;
}

.achievement-card {
  padding: 23px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.achievement-icon {
  flex: 0 0 48px;
  margin: 0;
}

.achievement-card h3 {
  font-family: "Outfit", sans-serif;
  margin-bottom: 5px;
}

.achievement-card .project-status {
  margin-top: 12px;
}

.cricket-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 55px;
}

.cricket-layout .section-heading {
  text-align: left;
  margin: 0;
}

.cricket-card {
  padding: 35px;
}

.cricket-symbol {
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  color: var(--blue);
  background: rgba(120,173,255,.12);
  font-size: 1.8rem;
  margin-bottom: 22px;
}

.contact-panel {
  text-align: center;
  max-width: 760px;
  margin: auto;
  padding: 55px 25px;
  border: 1px solid rgba(120,173,255,.24);
  border-radius: 24px;
  background: linear-gradient(145deg, rgba(20,38,61,.9), rgba(10,25,43,.9));
  box-shadow: var(--shadow);
}

.contact-panel > p:not(.eyebrow) {
  max-width: 550px;
  margin: 0 auto 25px;
}

.email-button {
  margin-bottom: 25px;
}

.contact-socials {
  justify-content: center;
}

.footer {
  border-top: 1px solid var(--border);
  padding: 27px 0;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.footer p {
  color: var(--muted);
  font-size: .78rem;
  text-align: center;
}

.footer .logo {
  font-size: 1.3rem;
}

#back-to-top {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 45px;
  height: 45px;
  border: 1px solid rgba(120,173,255,.35);
  border-radius: 50%;
  color: #08111f;
  background: var(--blue);
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: .25s;
  z-index: 50;
}

#back-to-top.visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity .7s ease, transform .7s ease;
}

.reveal.show {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 900px) {
  .nav-links { gap: 14px; }
  .nav-links a { font-size: .8rem; }
  .hero { gap: 30px; }
  .about-grid, .experience-grid, .project-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 700px) {
  .section { padding: 75px 0; }

  .menu-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    top: 76px;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 12px 5% 20px;
    background: rgba(8,17,31,.98);
    border-bottom: 1px solid var(--border);
  }

  .nav-links.active { display: flex; }

  .nav-links a {
    padding: 12px 5px;
    font-size: .95rem;
  }

  .nav-links .nav-contact {
    text-align: center;
    margin-top: 7px;
  }

  .hero {
    grid-template-columns: 1fr;
    padding-top: 65px;
    text-align: center;
  }

  .hero-description { margin-inline: auto; }
  .hero-buttons, .hero-socials { justify-content: center; }
  .hero-visual { margin: 20px auto 0; width: min(100%, 420px); }
  .tag-top { right: -1%; }
  .tag-bottom { left: -1%; }

  .about-grid, .experience-grid, .project-grid,
  .interest-grid, .cricket-layout {
    grid-template-columns: 1fr;
  }

  .section-heading { margin-bottom: 32px; }
  .cricket-layout .section-heading { text-align: center; }
  .footer-inner { flex-direction: column; }
}

@media (max-width: 420px) {
  .hero h1 { font-size: 3.1rem; }
  .hero-buttons { flex-direction: column; }
  .button { width: 100%; }
  .education-card { padding: 20px; gap: 14px; }
  .achievement-card { padding: 18px; gap: 14px; }
  .floating-tag { font-size: .7rem; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}