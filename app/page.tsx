"use client";

import { ArrowDown, ArrowUpRight, Asterisk, MoveUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CSSProperties, MouseEvent, ReactNode, useRef } from "react";

const portraitUrl =
  "https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png";

const galleryImages = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

const orbitals = [
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    className: "orbital orbital-moon",
    direction: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    className: "orbital orbital-gem",
    direction: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    className: "orbital orbital-lego",
    direction: 80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    className: "orbital orbital-cluster",
    direction: 80,
  },
];

const services = [
  {
    title: "3D Modeling",
    copy: "Detailed objects, characters and environments shaped around your story — made for products, campaigns and digital worlds.",
  },
  {
    title: "Rendering",
    copy: "Cinematic stills with carefully directed light, texture and atmosphere that make an idea feel unmistakably real.",
  },
  {
    title: "Motion Design",
    copy: "Expressive animation and motion systems that give brands rhythm, character and a memorable way to move.",
  },
  {
    title: "Branding",
    copy: "Distinct visual identities — from a singular mark to a flexible full system — built to stay recognizable everywhere.",
  },
  {
    title: "Web Design",
    copy: "Bold, responsive digital experiences where art direction, type and interaction work as one coherent composition.",
  },
];

type Project = {
  name: string;
  category: string;
  color: string;
  images: [string, string, string];
};

const projects: Project[] = [
  {
    name: "Nextlevel Studio",
    category: "Client / 2025",
    color: "#ddff57",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    ],
  },
  {
    name: "Aura Identity",
    category: "Personal / 2025",
    color: "#eab8ff",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    ],
  },
  {
    name: "Solaris Digital",
    category: "Client / 2024",
    color: "#ff754f",
    images: [
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    ],
  },
];

function FadeIn({
  children,
  delay = 0,
  x = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ContactButton({ label = "Contact me" }: { label?: string }) {
  return (
    <a className="contact-button" href="mailto:hello@jack.studio">
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function MagneticPortrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 18 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / 8);
    y.set((event.clientY - rect.top - rect.height / 2) / 8);
  }

  return (
    <motion.div
      className="portrait-wrap"
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.55 }}
    >
      <div className="portrait-glow" />
      <img src={portraitUrl} alt="Jack, 3D artist" />
      <div className="available-chip">
        <span /> Available for select projects
      </div>
    </motion.div>
  );
}

function HeroSection() {
  return (
    <section className="hero" id="top">
      <FadeIn y={-20} className="nav-shell">
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a className="nav-mark" href="#top" aria-label="Jack home">
            J<span>·</span>
          </a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </FadeIn>

      <motion.div
        className="hero-title-clip"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12 }}
      >
        <h1 className="hero-heading">Hi, I&apos;m Jack</h1>
      </motion.div>

      <MagneticPortrait />

      <div className="hero-bottom">
        <FadeIn delay={0.32}>
          <p className="hero-intro">
            A 3D creator driven by crafting striking and unforgettable digital
            worlds.
          </p>
        </FadeIn>
        <FadeIn delay={0.42} className="scroll-note">
          <ArrowDown aria-hidden="true" />
          Scroll to explore
        </FadeIn>
        <FadeIn delay={0.5}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rowOneX = useTransform(scrollYProgress, [0, 1], ["-28%", "-4%"]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ["-4%", "-28%"]);
  const firstRow = galleryImages.slice(0, 11);
  const secondRow = galleryImages.slice(11);

  return (
    <section className="marquee-section" ref={sectionRef} aria-label="Work reel">
      <div className="marquee-label">
        <span>Selected visual explorations</span>
        <span>2021—2026</span>
      </div>
      <motion.div className="reel-row" style={{ x: rowOneX }}>
        {[...firstRow, ...firstRow].map((src, index) => (
          <img
            key={`${src}-${index}`}
            src={src}
            alt="3D motion project preview"
            loading="lazy"
          />
        ))}
      </motion.div>
      <motion.div className="reel-row" style={{ x: rowTwoX }}>
        {[...secondRow, ...secondRow].map((src, index) => (
          <img
            key={`${src}-${index}`}
            src={src}
            alt="Experimental design project preview"
            loading="lazy"
          />
        ))}
      </motion.div>
    </section>
  );
}

function AnimatedCopy() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.82", "end 0.28"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.22, 1]);

  return (
    <motion.p ref={ref} className="about-copy" style={{ opacity }}>
      With more than five years of experience, I combine 3D craft, brand
      thinking and digital design to help ambitious ideas stand out. I love
      turning the unfamiliar into something you can almost touch. Let&apos;s build
      something incredible together.
    </motion.p>
  );
}

function AboutSection() {
  return (
    <section className="about" id="about">
      {orbitals.map((item, index) => (
        <motion.img
          key={item.src}
          className={item.className}
          src={item.src}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, x: item.direction, rotate: index % 2 ? -14 : 14 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.1 + index * 0.08 }}
        />
      ))}
      <div className="about-content">
        <FadeIn>
          <div className="section-kicker">
            <Asterisk aria-hidden="true" /> Behind the pixels
          </div>
          <h2 className="display-heading gradient-text">About me</h2>
        </FadeIn>
        <AnimatedCopy />
        <FadeIn delay={0.15}>
          <ContactButton label="Start a project" />
        </FadeIn>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services" id="services">
      <div className="light-kicker">Capabilities / 05</div>
      <h2 className="display-heading dark-display">Services</h2>
      <div className="service-list">
        {services.map((service, index) => (
          <motion.article
            className="service-row"
            key={service.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: index * 0.07 }}
          >
            <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <MoveUpRight aria-hidden="true" />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0.1, 0.72], [1, 0.94]);

  return (
    <div className="project-stage" ref={cardRef}>
      <motion.article
        className="project-card"
        style={{ scale, top: `calc(5rem + ${index * 24}px)` }}
      >
        <div className="project-topline">
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <a href="#contact" className="project-link">
            View project <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="project-gallery" style={{ "--accent": project.color } as CSSProperties}>
          <div className="project-stack">
            <img src={project.images[0]} alt={`${project.name} detail one`} loading="lazy" />
            <img src={project.images[1]} alt={`${project.name} detail two`} loading="lazy" />
          </div>
          <img className="project-hero-image" src={project.images[2]} alt={`${project.name} hero artwork`} loading="lazy" />
        </div>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section className="projects" id="projects">
      <div className="projects-head">
        <div className="section-kicker">
          <Asterisk aria-hidden="true" /> Selected work
        </div>
        <h2 className="display-heading gradient-text">Projects</h2>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.name} />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <div className="footer-orbit" aria-hidden="true" />
      <p>Have an idea worth making real?</p>
      <a href="mailto:hello@jack.studio">Let&apos;s talk</a>
      <div className="footer-meta">
        <span>Jack Studio © 2026</span>
        <span>3D / Motion / Digital</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
