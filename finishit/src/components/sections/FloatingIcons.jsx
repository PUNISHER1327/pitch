import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/* ─── SVG Icon Components ─────────────────────────────────────────── */
const NotionIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#191919"/>
    <path d="M29 24.5c2.5 2 5.5 1.8 8.8 1.6l37.5-2.3c.8 0 .1-.8-.3-.9l-6.3-4.5c-1.2-.9-2.8-1.9-5.9-1.6L26.4 19c-1.3.1-1.6.8-1 1.5l3.6 4z" fill="white"/>
    <path d="M31 32v37.5c0 2 1 2.7 3.2 2.5l41-2.3c2.2-.1 2.8-1.4 2.8-3V29.4c0-1.6-.6-2.4-2-2.3l-43 2.5c-1.5.1-2 .9-2 2.4z" fill="#191919" stroke="white" strokeWidth="2"/>
    <path d="M42 34l16-1v3L42 37v-3z" fill="white"/>
    <path d="M42 43l16-1v12l-16 1V43z" fill="white" opacity="0.5"/>
    <path d="M42 60l10-.5v5L42 65v-5z" fill="white" opacity="0.4"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#FF0000"/>
    <path d="M82 37.5s-.8-5.5-3.3-7.9C75.5 26.3 72 26.3 70.4 26 64.3 26 50 26 50 26s-14.3 0-20.4.5c-1.7.2-5.1.2-8.3 3.5-2.5 2.4-3.3 7.9-3.3 7.9S17 44 17 50.5v6c0 6.5.9 13 .9 13s.8 5.5 3.3 7.9c3.2 3.3 7.4 3.2 9.3 3.5C36 81.5 50 82 50 82s14.3 0 20.4-.6c1.6-.2 5.1-.2 8.3-3.5 2.5-2.4 3.3-7.9 3.3-7.9S83 63 83 56.5v-6c0-6.5-.9-13-.9-13z" fill="#CC0000"/>
    <path d="M43 60V40l22 10-22 10z" fill="white"/>
  </svg>
);

const LeetCodeIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#1A1A1A"/>
    <path d="M60 65H38a3 3 0 0 1 0-6h22a3 3 0 0 1 0 6z" fill="#FFA116"/>
    <path d="M55.7 77.6 42.4 64.3c-1.2-1.2-1.2-3.1 0-4.2l13.3-13.3c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2L48.8 62.2l11.1 11.1c1.2 1.2 1.2 3.1 0 4.2-1.1 1.2-3 1.2-4.2.1z" fill="#B3B3B3"/>
    <path d="M44 41c1.2-1.2 3.1-1.2 4.2 0l17 17c1.2 1.2 1.2 3.1 0 4.2-1.2 1.2-3.1 1.2-4.2 0l-17-17c-1.2-1.1-1.2-3 0-4.2z" fill="#FFA116"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#24292E"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M50 18C32.3 18 18 32.3 18 50c0 14.2 9.2 26.2 22 30.5 1.6.3 2.2-.7 2.2-1.5v-5.4c-8.9 1.9-10.8-4.3-10.8-4.3-1.5-3.7-3.6-4.7-3.6-4.7-2.9-2 .2-1.9.2-1.9 3.2.2 4.9 3.3 4.9 3.3 2.9 4.9 7.5 3.5 9.3 2.7.3-2.1 1.1-3.5 2-4.3-7.1-.8-14.6-3.6-14.6-15.8 0-3.5 1.2-6.3 3.3-8.6-.3-.8-1.4-4 .3-8.4 0 0 2.7-.9 8.8 3.3 2.6-.7 5.3-1.1 8-1.1 2.7 0 5.5.4 8 1.1 6.1-4.1 8.8-3.3 8.8-3.3 1.7 4.4.6 7.6.3 8.4 2 2.3 3.3 5.1 3.3 8.6 0 12.3-7.5 15-14.6 15.7 1.1 1 2.2 3 2.2 6v8.9c0 .8.6 1.8 2.2 1.5C72.8 76.2 82 64.2 82 50 82 32.3 67.7 18 50 18z" fill="white"/>
  </svg>
);

const CodeforcesIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#1A2332"/>
    <rect x="20" y="52" width="18" height="32" rx="3" fill="#EE3421"/>
    <rect x="41" y="33" width="18" height="51" rx="3" fill="#EE3421"/>
    <rect x="62" y="16" width="18" height="68" rx="3" fill="#EE3421"/>
  </svg>
);

const HackerRankIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#1BA94C"/>
    <path d="M50 18C32.3 18 18 32.3 18 50s14.3 32 32 32 32-14.3 32-32S67.7 18 50 18zm14 42H58v-9H42v9H36V40h6v9h16v-9h6v20z" fill="white"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#0A66C2"/>
    <path d="M30 42h10v30H30V42zm5-16a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM45 42h9.5v4.1h.1c1.3-2.5 4.6-5.1 9.4-5.1 10 0 11.9 6.6 11.9 15.2V72H66V57.9c0-3.4-.1-7.7-4.7-7.7-4.7 0-5.4 3.7-5.4 7.5V72H45V42z" fill="white"/>
  </svg>
);

const GeeksIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="100" height="100" rx="20" fill="#2F8D46"/>
    <path d="M18 50c0-4 3-7 7-7h8c0-5 4-9 9-9 2 0 4 .7 5.5 1.8C49 33.7 51 33 53 33c5 0 9 4 9 9h8c4 0 7 3 7 7v2H18v-2z" fill="white"/>
    <rect x="18" y="54" width="64" height="3" rx="1.5" fill="white"/>
  </svg>
);

/* ─── Scattered positions (absolutely placed, clear of center 28%–72%) ─ */
// Each icon: left/top as % of the section, size in px
const SCATTERED_ICONS = [
  // ── Left zone (0%–26%) ──────────────────────────────────────────
  { Icon: NotionIcon,     label: 'Notion',        left: '3%',  top: '8%',  size: 78, rotX:  8, rotY:  18, dur: 5.2, delay: 0.0, floatY: 16, glow: '#ffffff' },
  { Icon: LeetCodeIcon,   label: 'LeetCode',      left: '18%', top: '34%', size: 68, rotX: 14, rotY:  20, dur: 6.0, delay: 0.4, floatY: 12, glow: '#FFA116' },
  { Icon: CodeforcesIcon, label: 'Codeforces',    left: '5%',  top: '60%', size: 64, rotX:  6, rotY:  16, dur: 4.8, delay: 0.8, floatY: 18, glow: '#EE3421' },
  { Icon: GeeksIcon,      label: 'GeeksforGeeks', left: '20%', top: '76%', size: 58, rotX: 10, rotY:  22, dur: 5.6, delay: 1.2, floatY: 14, glow: '#2F8D46' },
  // ── Right zone (74%–96%) ────────────────────────────────────────
  { Icon: YouTubeIcon,    label: 'YouTube',       left: '78%', top: '6%',  size: 80, rotX: 10, rotY: -20, dur: 5.8, delay: 0.2, floatY: 14, glow: '#FF0000' },
  { Icon: GitHubIcon,     label: 'GitHub',        left: '88%', top: '38%', size: 70, rotX: 12, rotY: -18, dur: 4.9, delay: 0.6, floatY: 12, glow: '#ffffff' },
  { Icon: HackerRankIcon, label: 'HackerRank',    left: '72%', top: '62%', size: 64, rotX:  8, rotY: -22, dur: 6.3, delay: 1.0, floatY: 16, glow: '#1BA94C' },
  { Icon: LinkedInIcon,   label: 'LinkedIn',      left: '84%', top: '80%', size: 60, rotX: 14, rotY: -16, dur: 5.1, delay: 1.4, floatY: 18, glow: '#0A66C2' },
];

/* ─── 3D Floating Icon ──────────────────────────────────────────── */
const FloatingIcon3D = ({ Icon, label, left, top, size, rotX, rotY, dur, delay, floatY, glow }) => (
  <motion.div
    className="absolute select-none pointer-events-none"
    style={{ left, top }}
    initial={{ opacity: 0, scale: 0.3, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.9, delay, ease: [0.34, 1.56, 0.64, 1] }}
  >
    {/* float loop */}
    <motion.div
      animate={{ y: [0, -floatY, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {/* 3-D tilt */}
      <div style={{ perspective: '700px' }}>
        <div
          style={{
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            transformStyle: 'preserve-3d',
            width: size,
            height: size,
          }}
        >
          {/* icon face */}
          <div
            style={{
              width: size,
              height: size,
              borderRadius: '22%',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: [
                '0 1px 0 0 rgba(255,255,255,0.18)',
                `0 ${Math.round(size * 0.14)}px ${Math.round(size * 0.22)}px rgba(0,0,0,0.85)`,
                `0 ${Math.round(size * 0.28)}px ${Math.round(size * 0.4)}px rgba(0,0,0,0.45)`,
                `0 0 ${Math.round(size * 0.5)}px ${glow}28`,
              ].join(', '),
              border: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <Icon />
            {/* gloss top sheen */}
            <div
              style={{
                position: 'absolute', inset: 0, borderRadius: '22%',
                background: 'linear-gradient(155deg, rgba(255,255,255,0.20) 0%, transparent 48%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* contact shadow */}
          <div
            style={{
              position: 'absolute',
              bottom: -12, left: '10%', right: '10%',
              height: 14, borderRadius: '50%',
              background: 'rgba(0,0,0,0.55)',
              filter: 'blur(10px)',
            }}
          />
        </div>
      </div>

      {/* label */}
      <div
        style={{
          marginTop: 10, textAlign: 'center',
          fontSize: 10, fontFamily: 'monospace',
          color: '#ffffff',
          letterSpacing: '0.12em',
        }}
      >
        {label}
      </div>
    </motion.div>
  </motion.div>
);

/* ─── Main Section ──────────────────────────────────────────────── */
const FloatingIcons = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], ['-15px', '15px']);

  const platforms = ['LeetCode', 'GitHub', 'YouTube', 'Notion', 'Codeforces', 'HackerRank', 'GeeksforGeeks', 'LinkedIn'];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-background"
      style={{ minHeight: '100vh' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(255,122,0,0.07) 0%, transparent 70%)' }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Scattered Icons (positioned absolutely within section) */}
      {SCATTERED_ICONS.map((icon, i) => (
        <FloatingIcon3D key={i} {...icon} />
      ))}

      {/* Center text — in normal flow, z-index above icons */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center"
        style={{ minHeight: '100vh', padding: '80px 32%' }}
      >
        <motion.div style={{ y: textY }}>

          {/* Overline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#ff7a00',
              marginBottom: 32,
            }}
          >
            One Platform · All Platforms
          </motion.p>

          {/* Big Headline — 3 lines */}
          <div style={{ marginBottom: 32 }}>
            {[
              { text: 'Everything', orange: true },
              { text: 'you grind,', orange: false },
              { text: 'unified.', orange: false },
            ].map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  style={{
                    display: 'block',
                    fontSize: 'clamp(48px, 5.5vw, 84px)',
                    fontWeight: 800,
                    lineHeight: 0.97,
                    letterSpacing: '-0.03em',
                    background: w.orange
                      ? 'linear-gradient(135deg, #ff7a00 0%, #ffb347 100%)'
                      : 'linear-gradient(135deg, #f0f0f0 0%, rgba(240,240,240,0.6) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    paddingBottom: 4,
                  }}
                >
                  {w.text}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              fontSize: 15,
              color: 'rgba(155,155,155,0.9)',
              lineHeight: 1.75,
              marginBottom: 32,
            }}
          >
            FinishIt pulls your streaks, commits, watch time,
            and rankings from every platform — into one command center.
          </motion.p>

          {/* Platform pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}
          >
            {platforms.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '5px 13px',
                  borderRadius: 999,
                  fontSize: 10,
                  fontFamily: 'monospace',
                  letterSpacing: '0.1em',
                  color: 'rgba(255,255,255,0.38)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  background: 'rgba(255,255,255,0.03)',
                  cursor: 'default',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,122,0,0.4)';
                  e.currentTarget.style.color = 'rgba(255,122,0,0.85)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.38)';
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none z-20"
        style={{ height: 100, background: 'linear-gradient(to top, #050505, transparent)' }}
      />
    </section>
  );
};

export default FloatingIcons;
