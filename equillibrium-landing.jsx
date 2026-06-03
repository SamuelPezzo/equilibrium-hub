import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUMBER = "5511972698553";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20no%20Equillibrium%20Pilates.`;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --cream: oklch(0.97 0.012 90);
    --beige: oklch(0.91 0.025 85);
    --gold: oklch(0.72 0.11 75);
    --gold-dark: oklch(0.60 0.11 75);
    --sage: oklch(0.62 0.05 145);
    --sage-deep: oklch(0.42 0.05 145);
    --whatsapp: oklch(0.68 0.16 145);
    --text-title: #1A1A1A;
    --text-body: #3A3A3A;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text-body);
    scroll-behavior: smooth;
  }

  .serif { font-family: 'Cormorant Garamond', serif; }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.25rem 2rem;
    background: rgba(248,246,241,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(0,0,0,0.06);
    transition: all 0.3s ease;
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem; font-weight: 500; letter-spacing: 0.04em;
    color: var(--text-title); text-decoration: none;
    line-height: 1.1;
  }
  .nav-logo span { display: block; font-size: 0.65rem; font-family: 'DM Sans', sans-serif; letter-spacing: 0.18em; font-weight: 300; color: var(--sage); text-transform: uppercase; }
  .nav-links { display: flex; gap: 2rem; align-items: center; }
  .nav-links a { text-decoration: none; color: var(--text-body); font-size: 0.85rem; font-weight: 400; letter-spacing: 0.04em; transition: color 0.2s; }
  .nav-links a:hover { color: var(--sage-deep); }
  .nav-cta {
    background: var(--gold); color: white; border: none; cursor: pointer;
    padding: 0.6rem 1.2rem; border-radius: 2px; font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;
    text-decoration: none; display: flex; align-items: center; gap: 0.4rem;
    transition: background 0.2s, transform 0.15s;
  }
  .nav-cta:hover { background: var(--gold-dark); transform: translateY(-1px); }

  /* HERO */
  .hero {
    min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr;
    padding-top: 80px; overflow: hidden;
  }
  .hero-content {
    display: flex; flex-direction: column; justify-content: center;
    padding: 5rem 4rem 5rem 5rem;
  }
  .hero-eyebrow {
    font-size: 0.75rem; font-weight: 500; letter-spacing: 0.22em;
    text-transform: uppercase; color: var(--sage); margin-bottom: 1.5rem;
    display: flex; align-items: center; gap: 0.75rem;
  }
  .hero-eyebrow::before { content: ''; display: block; width: 2rem; height: 1px; background: var(--sage); }
  .hero-title {
    font-family: 'Cormorant Garamond', serif; font-size: clamp(2.8rem, 4vw, 4rem);
    font-weight: 400; line-height: 1.15; color: var(--text-title); margin-bottom: 1.5rem;
  }
  .hero-title em { font-style: italic; color: var(--sage-deep); }
  .hero-sub {
    font-size: 1rem; line-height: 1.75; color: var(--text-body); max-width: 420px;
    margin-bottom: 2.5rem; font-weight: 300;
  }
  .hero-btns { display: flex; flex-direction: column; gap: 0.75rem; align-items: flex-start; }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 0.6rem;
    background: var(--gold); color: white; text-decoration: none;
    padding: 0.9rem 2rem; border-radius: 2px;
    font-size: 0.9rem; font-weight: 500; letter-spacing: 0.04em;
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 4px 16px rgba(180,140,80,0.25);
  }
  .btn-primary:hover { background: var(--gold-dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(180,140,80,0.35); }
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 0.5rem;
    color: var(--text-body); text-decoration: none; font-size: 0.85rem;
    font-weight: 400; letter-spacing: 0.02em; border-bottom: 1px solid transparent;
    transition: border-color 0.2s, color 0.2s; padding-bottom: 2px;
  }
  .btn-secondary:hover { color: var(--sage-deep); border-color: var(--sage-deep); }
  .hero-image {
    position: relative; overflow: hidden;
  }
  .hero-image img { width: 100%; height: 100%; object-fit: cover; }
  .hero-image::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to right, var(--cream) 0%, transparent 20%);
  }
  .hero-badge {
    position: absolute; bottom: 2.5rem; left: -1.5rem; z-index: 2;
    background: white; padding: 1rem 1.5rem; border-radius: 4px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.12);
    font-size: 0.8rem; color: var(--text-body);
  }
  .hero-badge strong { display: block; font-size: 1.5rem; font-family: 'Cormorant Garamond', serif; color: var(--text-title); }

  /* SECTION SHARED */
  .section { padding: 6rem 2rem; }
  .section-inner { max-width: 1100px; margin: 0 auto; }
  .section-label {
    font-size: 0.72rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--sage); margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.6rem;
  }
  .section-label::before { content: ''; display: block; width: 1.5rem; height: 1px; background: var(--sage); }
  .section-title {
    font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 400; line-height: 1.2; color: var(--text-title); margin-bottom: 1.25rem;
  }
  .section-sub { font-size: 0.95rem; line-height: 1.8; color: var(--text-body); max-width: 520px; font-weight: 300; }

  /* SOBRE / DIFERENCIAIS */
  .sobre-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
  .sobre-image { position: relative; }
  .sobre-image img { width: 100%; height: 480px; object-fit: cover; border-radius: 2px; }
  .sobre-img-caption {
    position: absolute; bottom: -1.5rem; right: -1.5rem;
    background: var(--beige); padding: 1.25rem 1.5rem;
    font-family: 'Cormorant Garamond', serif; font-size: 1.1rem;
    color: var(--text-title); max-width: 200px; line-height: 1.4;
    border-left: 3px solid var(--gold);
  }
  .cards-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2.5rem; }
  .card {
    background: var(--beige); padding: 1.75rem; border-radius: 2px;
    border: 1px solid rgba(0,0,0,0.04); transition: transform 0.2s, box-shadow 0.2s;
    position: relative; overflow: hidden;
  }
  .card:hover { transform: translateY(-3px); box-shadow: 0 12px 36px rgba(0,0,0,0.08); }
  .card::before {
    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px;
    background: linear-gradient(to right, var(--gold), transparent);
  }
  .card-icon { width: 40px; height: 40px; margin-bottom: 1rem; color: var(--sage); }
  .card-title { font-size: 0.95rem; font-weight: 500; color: var(--text-title); margin-bottom: 0.4rem; }
  .card-text { font-size: 0.82rem; line-height: 1.65; color: var(--text-body); font-weight: 300; }

  /* DEPOIMENTOS */
  .depoimentos { background: var(--beige); }
  .depo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 3rem; }
  .depo-card {
    background: var(--cream); padding: 2rem; border-radius: 2px;
    border: 1px solid rgba(0,0,0,0.05); position: relative;
    transition: transform 0.2s;
  }
  .depo-card:hover { transform: translateY(-3px); }
  .depo-quote {
    font-family: 'Cormorant Garamond', serif; font-size: 3rem;
    color: var(--gold); line-height: 0.5; margin-bottom: 1rem; opacity: 0.6;
  }
  .depo-text { font-size: 0.88rem; line-height: 1.8; color: var(--text-body); font-weight: 300; margin-bottom: 1.5rem; font-style: italic; }
  .depo-stars { color: var(--gold); font-size: 0.9rem; margin-bottom: 0.5rem; }
  .depo-name { font-size: 0.82rem; font-weight: 500; color: var(--text-title); }

  /* LOCALIZAÇÃO */
  .localizacao-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
  .map-placeholder {
    width: 100%; height: 400px; background: var(--beige);
    border-radius: 2px; overflow: hidden; position: relative;
    border: 1px solid rgba(0,0,0,0.06);
  }
  .map-placeholder iframe { width: 100%; height: 100%; border: none; }
  .contact-items { display: flex; flex-direction: column; gap: 1.75rem; margin-top: 2.5rem; }
  .contact-item { display: flex; gap: 1rem; align-items: flex-start; }
  .contact-icon {
    width: 40px; height: 40px; background: var(--beige); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: var(--sage);
  }
  .contact-label { font-size: 0.72rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.12em; color: var(--sage); margin-bottom: 0.2rem; }
  .contact-value { font-size: 0.9rem; color: var(--text-title); font-weight: 400; line-height: 1.5; }
  .contact-cta {
    display: inline-flex; align-items: center; gap: 0.6rem; margin-top: 2rem;
    background: var(--whatsapp); color: white; text-decoration: none;
    padding: 1rem 2rem; border-radius: 2px; font-size: 0.9rem; font-weight: 500;
    transition: opacity 0.2s, transform 0.2s;
  }
  .contact-cta:hover { opacity: 0.9; transform: translateY(-2px); }

  /* FOOTER */
  .footer {
    background: var(--text-title); color: rgba(255,255,255,0.7);
    padding: 3rem 2rem 2rem;
  }
  .footer-inner { max-width: 1100px; margin: 0 auto; }
  .footer-top { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 2rem; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 1.5rem; }
  .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; color: white; }
  .footer-logo span { display: block; font-family: 'DM Sans', sans-serif; font-size: 0.65rem; letter-spacing: 0.18em; color: rgba(255,255,255,0.4); margin-top: 2px; text-transform: uppercase; }
  .footer-links { display: flex; gap: 2rem; }
  .footer-links a { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 0.83rem; transition: color 0.2s; }
  .footer-links a:hover { color: white; }
  .footer-social { display: flex; gap: 1rem; }
  .social-btn {
    width: 36px; height: 36px; background: rgba(255,255,255,0.08);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.6); cursor: pointer; transition: background 0.2s, color 0.2s;
    text-decoration: none;
  }
  .social-btn:hover { background: var(--gold); color: white; }
  .footer-copy { font-size: 0.75rem; color: rgba(255,255,255,0.35); }

  /* FLOATING WA BUTTON */
  .float-wa {
    position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 200;
    width: 56px; height: 56px; background: var(--whatsapp);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    color: white; text-decoration: none;
    box-shadow: 0 4px 20px rgba(0,0,0,0.25);
    transition: transform 0.2s, box-shadow 0.2s;
    animation: pulse 2.5s infinite;
  }
  .float-wa:hover { transform: scale(1.1); box-shadow: 0 8px 30px rgba(0,0,0,0.3); animation: none; }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 4px 20px rgba(0,0,0,0.25), 0 0 0 0 rgba(78,170,100,0.4); }
    50% { box-shadow: 0 4px 20px rgba(0,0,0,0.25), 0 0 0 12px rgba(78,170,100,0); }
  }

  /* MOBILE */
  @media (max-width: 768px) {
    .hero { grid-template-columns: 1fr; min-height: auto; }
    .hero-content { padding: 6rem 1.5rem 2.5rem; }
    .hero-image { height: 300px; }
    .hero-image::after { background: linear-gradient(to bottom, var(--cream) 0%, transparent 30%); }
    .sobre-grid, .localizacao-grid { grid-template-columns: 1fr; gap: 2rem; }
    .sobre-image img { height: 280px; }
    .sobre-img-caption { right: 0; }
    .cards-grid { grid-template-columns: 1fr; }
    .depo-grid { grid-template-columns: 1fr; }
    .nav-links { display: none; }
    .section { padding: 4rem 1.5rem; }
    .footer-top { flex-direction: column; gap: 1.5rem; }
    .footer-links { flex-wrap: wrap; gap: 1rem; }
  }

  /* Fade-in animation */
  .fade-up {
    opacity: 0; transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-up.visible { opacity: 1; transform: translateY(0); }
`;

function StarRating() {
  return (
    <div className="depo-stars">
      {"★★★★★"}
    </div>
  );
}

function WaIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  );
}
function StarIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}
function AwardIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
    </svg>
  );
}
function RainbowIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 17a10 10 0 0 0-20 0"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M10 17a2 2 0 0 1 4 0"/>
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export default function EquilliberiumLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const depoimentos = [
    { text: "Professores altamente capacitados, aulas dinâmicas e muito bem pensadas. Não abro mão de fazer Pilates com essa equipe. Nota 1000!", author: "Fabiana Sorrilha" },
    { text: "Amando incluir o pilates na minha rotina! A Jéssica e todos os outros professores são super atenciosos e preparados! O estúdio é lindo, sempre impecável!", author: "Luna Ricardo" },
    { text: "Estúdio muito bem organizado, com profissionais qualificados. As aulas são conduzidas com cuidado, respeitando os limites. O ambiente é acolhedor e os equipamentos são ótimos.", author: "Ana Helena Pereira" },
  ];

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          Equillibrium
          <span>Pilates & Saúde</span>
        </a>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#metodologia">Metodologia</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="nav-cta">
            <WaIcon size={14} />
            Agendar Aula
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow fade-up">Ribeirão Pires · SP</div>
          <h1 className="hero-title fade-up" style={{transitionDelay:'0.1s'}}>
            Encontre o seu<br />
            <em>equilíbrio</em> e<br />
            transforme sua rotina.
          </h1>
          <p className="hero-sub fade-up" style={{transitionDelay:'0.2s'}}>
            Aulas de Pilates dinâmicas, equipamentos de ponta e um ambiente totalmente acolhedor no centro de Ribeirão Pires.
          </p>
          <div className="hero-btns fade-up" style={{transitionDelay:'0.3s'}}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <WaIcon size={18} />
              Fale com a gente no WhatsApp
            </a>
            <a href="#sobre" className="btn-secondary">
              Conheça o estúdio →
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://ibb.co/1GhHhBMr"
            alt="Estúdio de pilates"
          />
          <div className="hero-badge fade-up" style={{transitionDelay:'0.5s'}}>
            <strong>+5 anos</strong>
            transformando vidas
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="section">
        <div className="section-inner">
          <div className="sobre-grid">
            <div className="fade-up">
              <div className="section-label">Sobre Nós</div>
              <h2 className="section-title">Um espaço criado com amor e propósito</h2>
              <p className="section-sub">
                O Equillibrium é um estúdio de pilates no coração de Ribeirão Pires, gerido por mulheres apaixonadas por saúde e bem-estar. Aqui, cada aluno é único — e cada aula é pensada para respeitar seus limites e promover sua evolução.
              </p>
              <div className="cards-grid">
                {[
                  { icon: <HeartIcon />, title: "Ambiente Acolhedor", text: "Espaço lindo, organizado e impecável. Você vai querer voltar sempre." },
                  { icon: <RainbowIcon />, title: "Inclusivo & Diverso", text: "Empresa gerida por mulheres que orgulhosamente acolhe a comunidade LGBTQ+." },
                  { icon: <UsersIcon />, title: "Cuidado Personalizado", text: "Aulas que respeitam seus limites, com evolução constante e segura." },
                  { icon: <AwardIcon />, title: "Equipe Qualificada", text: "Professores altamente capacitados. Destaque especial à professora Jéssica." },
                ].map((card, i) => (
                  <div className="card fade-up" key={i} style={{transitionDelay: `${i * 0.1}s`}}>
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-title">{card.title}</div>
                    <div className="card-text">{card.text}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sobre-image fade-up" style={{transitionDelay:'0.2s'}}>
              <img
                src="https://ibb.co/zHNX81Sx"
                alt="Aula de pilates"
              />
              <div className="sobre-img-caption">
                "Seu corpo merece este cuidado."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section id="metodologia" className="section" style={{background:'var(--beige)'}}>
        <div className="section-inner">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center'}}>
            <div style={{position:'relative', overflow:'hidden', borderRadius:'2px'}}>
              <img
                src="https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?w=700&q=80&fit=crop"
                alt="Equipamento de pilates"
                style={{width:'100%', height:'420px', objectFit:'cover', borderRadius:'2px', display:'block'}}
                className="fade-up"
              />
            </div>
            <div className="fade-up" style={{transitionDelay:'0.15s'}}>
              <div className="section-label">Nossa Metodologia</div>
              <h2 className="section-title">Pilates que transforma de dentro para fora</h2>
              <p className="section-sub" style={{marginBottom:'1.5rem'}}>
                Trabalhamos com equipamentos de ponta — Reformer, Cadillac, Chair — e aulas em grupos reduzidos para garantir atenção individualizada.
              </p>
              <p className="section-sub">
                Nossa abordagem une técnica, respiração e consciência corporal. Seja você iniciante ou avançado, vai encontrar aqui a aula ideal para o seu momento.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{marginTop:'2rem', display:'inline-flex'}}>
                <WaIcon size={16} />
                Agendar Aula Experimental
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="section depoimentos">
        <div className="section-inner">
          <div className="fade-up" style={{textAlign:'center'}}>
            <div className="section-label" style={{justifyContent:'center'}}>Depoimentos</div>
            <h2 className="section-title">O que dizem nossos alunos</h2>
          </div>
          <div className="depo-grid">
            {depoimentos.map((d, i) => (
              <div className="depo-card fade-up" key={i} style={{transitionDelay:`${i*0.12}s`}}>
                <div className="depo-quote">"</div>
                <p className="depo-text">{d.text}</p>
                <StarRating />
                <div className="depo-name">{d.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section id="contato" className="section">
        <div className="section-inner">
          <div className="localizacao-grid">
            <div className="fade-up">
              <div className="section-label">Localização & Contato</div>
              <h2 className="section-title">Venha nos visitar</h2>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon"><MapPinIcon /></div>
                  <div>
                    <div className="contact-label">Endereço</div>
                    <div className="contact-value">R. Euclídes da Cunha, 117 — Sala 18<br />Centro, Ribeirão Pires - SP, 09400-220<br /><span style={{color:'var(--sage)', fontSize:'0.82rem'}}>Edifício Central</span></div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><ClockIcon /></div>
                  <div>
                    <div className="contact-label">Horário</div>
                    <div className="contact-value">Segunda a Sexta · até 22h00<br />Sábado · sob consulta</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><PhoneIcon /></div>
                  <div>
                    <div className="contact-label">WhatsApp</div>
                    <div className="contact-value">(11) 97269-8553</div>
                  </div>
                </div>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="contact-cta">
                <WaIcon size={20} />
                Agendar pelo WhatsApp
              </a>
            </div>
            <div className="fade-up" style={{transitionDelay:'0.2s'}}>
              <div className="map-placeholder">
                <iframe
                  title="Localização Equillibrium Pilates"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.627!2d-46.411!3d-23.714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5b2e9f2d7a1%3A0x0!2sR.%20Eucl%C3%ADdes%20da%20Cunha%2C%20117%20-%20Centro%2C%20Ribeir%C3%A3o%20Pires!5e0!3m2!1spt-BR!2sbr!4v1680000000000!5m2!1spt-BR!2sbr"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo">
                Equillibrium
                <span>Pilates & Saúde · Ribeirão Pires</span>
              </div>
            </div>
            <div className="footer-links">
              <a href="#sobre">Sobre</a>
              <a href="#metodologia">Metodologia</a>
              <a href="#depoimentos">Depoimentos</a>
              <a href="#contato">Contato</a>
            </div>
            <div className="footer-social">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" title="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn" title="Facebook">
                <FacebookIcon />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="social-btn" title="WhatsApp">
                <WaIcon size={16} />
              </a>
            </div>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} Equillibrium Stúdio Pilates & Saúde · Todos os direitos reservados · CNPJ sob consulta
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="float-wa" title="Fale no WhatsApp">
        <WaIcon size={26} />
      </a>
    </>
  );
}
