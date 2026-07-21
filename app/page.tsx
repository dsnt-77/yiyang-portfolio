"use client";

import { ArrowUpRight, Asterisk, MoveUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CSSProperties, MouseEvent, ReactNode, useRef, useState } from "react";

const galleryImages = [
  "/portfolio/flashlight-hero.jpg",
  "/portfolio/handwash-hero.jpg",
  "/portfolio/scooter-hero.jpg",
  "/portfolio/lounge-hero.jpg",
  "/portfolio/flashlight-sketch.jpg",
  "/portfolio/handwash-sketch.jpg",
  "/portfolio/scooter-sketch.jpg",
  "/portfolio/lounge-process.jpg",
  "/portfolio/flashlight-details.jpg",
  "/portfolio/handwash-details.jpg",
  "/portfolio/scooter-details.jpg",
  "/portfolio/lounge-details.jpg",
  "/portfolio/graphic-works.jpg",
  "/portfolio/model-works.jpg",
  "/portfolio/render-works.jpg",
];

const orbitals = [
  {
    src: "/portfolio/flashlight-hero.jpg",
    className: "orbital orbital-moon",
    direction: -80,
  },
  {
    src: "/portfolio/handwash-hero.jpg",
    className: "orbital orbital-gem",
    direction: -80,
  },
  {
    src: "/portfolio/scooter-hero.jpg",
    className: "orbital orbital-lego",
    direction: 80,
  },
  {
    src: "/portfolio/lounge-hero.jpg",
    className: "orbital orbital-cluster",
    direction: 80,
  },
];

const experiences = [
  {
    title: "Flova AI 产品运营",
    copy: "雨舟科技 · 2026.07—至今｜每周稳定产出 10 条社媒内容并搭建热点日历；围绕热点与版本更新策划活动，筛选优质作品、邀约创作者入驻展示；跟进用户需求，提交的 2 条产品建议均获采纳。",
  },
  {
    title: "海外 KOL 协同",
    copy: "亿万创想 · 2026.04—2026.07｜负责 KOL 日常邮件、合作优先级与交付排期，参与脚本、剪辑和视觉内容制作；协同运营 YouTube 约 5 万粉丝账号，单条合作约 300 美元，平均播放 7,000+。",
  },
  {
    title: "海外增长与转化",
    copy: "Dynal · 2026.01—2026.04｜面向北美市场日均触达 25 位 KOL、周均落地 5 个合作；将 50 万粉丝级 KOL 报价由 1,000 美元谈至 300 美元，节省 70%；提交 3 条支付体验建议，2 条获采纳。",
  },
];

const heroSignals = [
  {
    label: "AI Product",
    href: "#experience",
    copy: "把社媒反馈、用户需求和版本更新整理成可执行的产品建议。",
  },
  {
    label: "AIGC Content",
    href: "#projects",
    copy: "用热点日历、内容选题和作品筛选维持账号活跃与创作者生态。",
  },
  {
    label: "Overseas Ops",
    href: "#experience",
    copy: "面向海外 KOL 与用户做沟通、排期、报价协同和增长转化。",
  },
  {
    label: "Design Craft",
    href: "#about",
    copy: "用工业设计训练补足产品审美、体验判断和落地表达。",
  },
];

type Project = {
  name: string;
  category: string;
  color: string;
  cover: string;
  images: [string, string, string];
};

const projects: Project[] = [
  {
    name: "户外照明手电",
    category: "Industrial Design / 2025",
    color: "#7caeff",
    cover: "/portfolio/flashlight-cover.jpg",
    images: [
      "/portfolio/flashlight-hero.jpg",
      "/portfolio/flashlight-details.jpg",
      "/portfolio/flashlight-lifestyle.jpg",
    ],
  },
  {
    name: "儿童洗手机",
    category: "Product & Interaction / 2025",
    color: "#ffcd74",
    cover: "/portfolio/handwash-cover.jpg",
    images: [
      "/portfolio/handwash-hero.jpg",
      "/portfolio/handwash-details.jpg",
      "/portfolio/handwash-lifestyle.jpg",
    ],
  },
  {
    name: "城市电动滑板车",
    category: "Mobility Design / 2025",
    color: "#ff875f",
    cover: "/portfolio/scooter-cover.jpg",
    images: [
      "/portfolio/scooter-hero.jpg",
      "/portfolio/scooter-details.jpg",
      "/portfolio/scooter-lifestyle.jpg",
    ],
  },
  {
    name: "公共健康休息厅",
    category: "System Design / 2024",
    color: "#6dff8d",
    cover: "/portfolio/lounge-cover.jpg",
    images: [
      "/portfolio/lounge-hero.jpg",
      "/portfolio/lounge-system.jpg",
      "/portfolio/lounge-details.jpg",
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

function ContactButton({
  label = "联系我",
  href = "mailto:2656738323@qq.com",
  download = false,
}: {
  label?: string;
  href?: string;
  download?: boolean;
}) {
  return (
    <a className="contact-button" href={href} download={download || undefined}>
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function MagneticPortfolio() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(smoothX, [-42, 42], [-4, 4]);
  const rotateX = useTransform(smoothY, [-42, 42], [4, -4]);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / 12);
    y.set((event.clientY - rect.top - rect.height / 2) / 12);
  }

  return (
    <motion.div
      className="portrait-wrap"
      style={{ x: smoothX, y: smoothY, rotateX, rotateY }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      initial={{ opacity: 0, y: 44, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.55 }}
    >
      <div className="portrait-glow" />
      <motion.img
        src="/avatar-yiyang-hero.png"
        alt="李怡洋 3D 卡通头像"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function HeroSection() {
  const [activeSignal, setActiveSignal] = useState(heroSignals[0]);

  return (
    <section className="hero" id="top">
      <FadeIn y={-20} className="nav-shell">
        <nav aria-label="主导航">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a className="nav-mark" href="#top" aria-label="李怡洋首页">
            LY<span>·</span>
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
        <h1 className="hero-heading">Hi, I&apos;m Yiyang</h1>
      </motion.div>

      <MagneticPortfolio />

      <div className="hero-cues" aria-label="能力线索">
        {heroSignals.map((signal, index) => (
          <a
            className={`hero-cue hero-cue-${index + 1} ${
              activeSignal.label === signal.label ? "is-active" : ""
            }`}
            href={signal.href}
            key={signal.label}
            onFocus={() => setActiveSignal(signal)}
            onMouseEnter={() => setActiveSignal(signal)}
          >
            {signal.label}
          </a>
        ))}
      </div>

      <motion.div
        className="hero-signal"
        key={activeSignal.label}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <span>{activeSignal.label}</span>
        <p>{activeSignal.copy}</p>
      </motion.div>

      <div className="hero-bottom">
        <FadeIn delay={0.32}>
          <p className="hero-intro">
            AI 产品运营 × 海外增长 × AIGC 内容，把内容洞察转成产品反馈与真实增长。
          </p>
        </FadeIn>
        <FadeIn delay={0.5}>
          <ContactButton label="下载简历" href="/resume-li-yiyang.pdf" download />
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
  const rowOneX = useTransform(scrollYProgress, [0, 1], ["-24%", "-4%"]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ["-4%", "-24%"]);
  const firstRow = galleryImages.slice(0, 8);
  const secondRow = galleryImages.slice(8);

  return (
    <section className="marquee-section" ref={sectionRef} aria-label="作品预览">
      <div className="marquee-label">
        <span>Selected product explorations</span>
        <span>2021—2025</span>
      </div>
      <motion.div className="reel-row" style={{ x: rowOneX }}>
        {[...firstRow, ...firstRow].map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="李怡洋作品集项目预览" loading="lazy" />
        ))}
      </motion.div>
      <motion.div className="reel-row" style={{ x: rowTwoX }}>
        {[...secondRow, ...secondRow].map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="李怡洋设计过程与视觉作品" loading="lazy" />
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
      我拥有产品设计与机械工程复合背景，也是一名 AI 产品运营实践者。擅长从用户需求、内容热点和产品版本出发，完成内容策划、活动运营、创作者引入与产品反馈闭环；工业设计训练则让我持续关注真实场景、使用体验与落地可行性。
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
          initial={{ opacity: 0, x: item.direction, rotate: index % 2 ? -8 : 8 }}
          whileInView={{ opacity: 1, x: 0, rotate: index % 2 ? -5 : 5 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.1 + index * 0.08 }}
        />
      ))}
      <div className="about-content">
        <FadeIn>
          <div className="section-kicker">
            <Asterisk aria-hidden="true" /> Product thinking × Design craft
          </div>
          <h2 className="display-heading gradient-text">About me</h2>
        </FadeIn>
        <AnimatedCopy />
        <FadeIn delay={0.08} className="about-facts">
          <span>产品设计本科 · GPA 3.6 / 前 10%</span>
          <span>机械设计及其自动化 · 二学位</span>
          <span>CET-6 · 海外 KOL 沟通</span>
        </FadeIn>
        <FadeIn delay={0.15}>
          <ContactButton label="联系我" />
        </FadeIn>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="services" id="experience">
      <div className="light-kicker">Selected roles / 03</div>
      <h2 className="display-heading dark-display">Experience</h2>
      <div className="service-list">
        {experiences.map((experience, index) => (
          <motion.article
            className="service-row"
            key={experience.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: index * 0.07 }}
          >
            <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{experience.title}</h3>
            <p>{experience.copy}</p>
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
          <a href={project.cover} className="project-link" target="_blank" rel="noreferrer">
            项目封面 <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="project-gallery" style={{ "--accent": project.color } as CSSProperties}>
          <img
            className="project-hero-image"
            src={project.images[0]}
            alt={`${project.name}主视觉`}
            loading="lazy"
          />
          <div className="project-stack">
            <img src={project.images[1]} alt={`${project.name}功能细节`} loading="lazy" />
            <img src={project.images[2]} alt={`${project.name}场景展示`} loading="lazy" />
          </div>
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
          <Asterisk aria-hidden="true" /> Selected work / 04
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
      <p>想聊聊 AI、产品或设计？</p>
      <a href="mailto:2656738323@qq.com">Let&apos;s talk</a>
      <div className="footer-meta">
        <span>Li Yiyang © 2026</span>
        <span>AI Product / Operations / Design</span>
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
      <ExperienceSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
