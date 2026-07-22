"use client";

import { ArrowUpRight, Asterisk, MoveUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CSSProperties, MouseEvent, ReactNode, useEffect, useRef, useState } from "react";

type GalleryImage = {
  src: string;
  kind: "wide" | "portrait";
  alt: string;
};

const galleryImages: GalleryImage[] = [
  {
    src: "/portfolio/flova-wall-optimized/flova-football-idea-stadium.jpg",
    kind: "wide",
    alt: "Flova AI 足球灵感项目封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-agent-canvas-mode.jpg",
    kind: "wide",
    alt: "Flova AI Agent Canvas Mode 功能更新封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-football-one-tap.jpg",
    kind: "wide",
    alt: "Flova AI 一键生成足球创意封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-best-works-drones.jpg",
    kind: "portrait",
    alt: "Flova AI 无人机创作者作品封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-creator-feature-fireworks.jpg",
    kind: "portrait",
    alt: "Flova AI 日本创作者特集烟花封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-new-model-asset-library-city.jpg",
    kind: "portrait",
    alt: "Flova AI 新模型素材库介绍封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-sushi-tutorial.jpg",
    kind: "portrait",
    alt: "Flova AI 寿司教程封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-volcano-new-model.jpg",
    kind: "portrait",
    alt: "Flova AI 火山新模型封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-sushi-creator-special.jpg",
    kind: "wide",
    alt: "Flova AI 日本寿司创作者特集横版封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-world-cup-timeslip.jpg",
    kind: "wide",
    alt: "Flova AI 世界杯时间滑动案例封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-anime-showcase.jpg",
    kind: "wide",
    alt: "Flova AI 动漫现实世界案例封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-football-tutorial.jpg",
    kind: "portrait",
    alt: "Flova AI 足球教程封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-spacesuit-intro.jpg",
    kind: "portrait",
    alt: "Flova AI 太空服全新版本介绍封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-summer-character-reveal.jpg",
    kind: "portrait",
    alt: "Flova AI 夏日祭主角展示教程封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-battle-scene-idea.jpg",
    kind: "portrait",
    alt: "Flova AI 战斗氛围镜头创意封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-reality-world-tutorial.jpg",
    kind: "portrait",
    alt: "Flova AI 现实世界教程封面",
  },
  {
    src: "/portfolio/flova-wall-optimized/flova-seedance-25-coming-soon.jpg",
    kind: "portrait",
    alt: "Flova AI Seedance 2.5 品牌视觉封面",
  },
];

const orbitals = [
  {
    src: "/orbitals/moon-icon.png",
    className: "orbital orbital-moon",
    direction: -80,
  },
  {
    src: "/orbitals/p59-1.png",
    className: "orbital orbital-gem",
    direction: -80,
  },
  {
    src: "/orbitals/lego-icon.png",
    className: "orbital orbital-lego",
    direction: 80,
  },
  {
    src: "/orbitals/group-134.png",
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
    title: "海外创作者助理（YouTube）",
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
  linkLabel?: string;
  images: string[];
};

const projects: Project[] = [
  {
    name: "设计作品集",
    category: "Industrial design portfolio / 2024—2025",
    color: "#7caeff",
    cover: "/portfolio/li-yiyang-portfolio-content.pdf",
    linkLabel: "查看作品集",
    images: [
      "/portfolio/flashlight-hero.jpg",
      "/portfolio/handwash-hero.jpg",
      "/portfolio/scooter-hero.jpg",
      "/portfolio/lounge-hero.jpg",
    ],
  },
  {
    name: "视频剪辑案例",
    category: "James Xi AI YouTube / 视频剪辑",
    color: "#58b7ff",
    cover: "https://www.youtube.com/@aiJamesxi/videos",
    linkLabel: "查看频道",
    images: [
      "/portfolio/youtube/jamesxi-ai-music.jpg",
      "/portfolio/youtube/jamesxi-product-ads.jpg",
      "/portfolio/youtube/jamesxi-music-video.jpg",
      "/portfolio/youtube/jamesxi-family-photos.jpg",
    ],
  },
  {
    name: "账号运营案例",
    category: "James Xi × Flova AI / 社媒账号运营",
    color: "#69d8ff",
    cover: "https://x.com/Flovaai",
    linkLabel: "查看账号",
    images: [
      "/portfolio/accounts/jamesxi-youtube-studio.svg",
      "/portfolio/accounts/flovaai-x.svg",
      "/portfolio/accounts/flovaai-japan-x.svg",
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

function CustomCursor() {
  const cursorX = useMotionValue(-120);
  const cursorY = useMotionValue(-120);
  const smoothX = useSpring(cursorX, { stiffness: 560, damping: 42, mass: 0.22 });
  const smoothY = useSpring(cursorY, { stiffness: 560, damping: 42, mass: 0.22 });
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!finePointer.matches) {
      return;
    }

    const interactiveSelector =
      "a, button, input, textarea, select, [role='button'], [role='tab'], .footer-talk-stage, .project-gallery";

    function handlePointerMove(event: PointerEvent) {
      const target = event.target;

      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);
      setIsInteractive(target instanceof Element && Boolean(target.closest(interactiveSelector)));
    }

    function handlePointerLeave() {
      setIsVisible(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className={`site-cursor ${isVisible ? "is-visible" : ""} ${
        isInteractive ? "is-interactive" : ""
      }`}
      style={{ x: smoothX, y: smoothY }}
      aria-hidden="true"
    >
      <span />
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

      <div className="hero-flow-text" aria-hidden="true">
        <div className="hero-flow-orbit">
          <div className="hero-flow-row hero-flow-row-one">
            <span>YANGYANG&apos;S PERSONAL WEBSITE · PORTFOLIO · </span>
            <span>YANGYANG&apos;S PERSONAL WEBSITE · PORTFOLIO · </span>
            <span>YANGYANG&apos;S PERSONAL WEBSITE · PORTFOLIO · </span>
            <span>YANGYANG&apos;S PERSONAL WEBSITE · PORTFOLIO · </span>
          </div>
          <div className="hero-flow-row hero-flow-row-two">
            <span>YANGYANG&apos;S PORTFOLIO WEBSITE · PERSONAL SITE · </span>
            <span>YANGYANG&apos;S PORTFOLIO WEBSITE · PERSONAL SITE · </span>
            <span>YANGYANG&apos;S PORTFOLIO WEBSITE · PERSONAL SITE · </span>
            <span>YANGYANG&apos;S PORTFOLIO WEBSITE · PERSONAL SITE · </span>
          </div>
        </div>
      </div>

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
  const firstRow = galleryImages.slice(0, 9);
  const secondRow = galleryImages.slice(9);

  return (
    <section className="marquee-section" ref={sectionRef} aria-label="作品预览">
      <div className="marquee-label">
        <span>Selected Flova visuals</span>
        <span>Content covers / brand moments</span>
      </div>
      <motion.div className="reel-row" style={{ x: rowOneX }}>
        {[...firstRow, ...firstRow].map((image, index) => (
          <img
            className={`reel-item is-${image.kind}`}
            key={`${image.src}-${index}`}
            src={image.src}
            alt={image.alt}
            loading="lazy"
          />
        ))}
      </motion.div>
      <motion.div className="reel-row" style={{ x: rowTwoX }}>
        {[...secondRow, ...secondRow].map((image, index) => (
          <img
            className={`reel-item is-${image.kind}`}
            key={`${image.src}-${index}`}
            src={image.src}
            alt={image.alt}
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
          <span>CET-6 · 海外产品运营</span>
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
  const isFourUp = project.images.length >= 4;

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
            {project.linkLabel ?? "查看案例"} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div
          className={`project-gallery ${isFourUp ? "is-four-up" : ""}`}
          style={{ "--accent": project.color } as CSSProperties}
        >
          {project.images.map((src, imageIndex) => (
            <img
              className={imageIndex === 0 ? "project-hero-image" : undefined}
              src={src}
              alt={`${project.name}展示 ${imageIndex + 1}`}
              loading="lazy"
              key={src}
            />
          ))}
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
          <Asterisk aria-hidden="true" /> Selected work / 03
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

type ContactMethod = {
  id: string;
  label: string;
  detail: string;
  href?: string;
  particleText: string;
  palette: number[];
};

const contactMethods: ContactMethod[] = [
  {
    id: "email",
    label: "邮箱",
    detail: "2656738323@qq.com",
    href: "mailto:2656738323@qq.com",
    particleText: "EMAIL",
    palette: [198, 208, 218, 184, 352, 278],
  },
  {
    id: "wechat",
    label: "微信",
    detail: "Gnayiyil0618",
    particleText: "WECHAT",
    palette: [184, 196, 210, 222, 2, 286],
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    detail: "ChangJiangyy",
    href: "https://www.linkedin.com/in/ChangJiangyy/",
    particleText: "LINKEDIN",
    palette: [198, 208, 220, 232, 176, 272],
  },
  {
    id: "x",
    label: "X",
    detail: "@Gnaygnayli",
    href: "https://x.com/Gnaygnayli",
    particleText: "X.COM",
    palette: [194, 204, 216, 228, 350, 282],
  },
];

const talkParticle = {
  particleText: "LET'S TALK",
  palette: [196, 206, 218, 184, 352, 228, 278],
};

function ParticleWordCanvas({
  active,
  palette,
  word,
}: {
  active: boolean;
  palette: number[];
  word: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleStateRef = useRef({ active, palette, word });
  const rebuildRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    particleStateRef.current = { active, palette, word };
    rebuildRef.current();
  }, [active, palette, word]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      homeX: number;
      homeY: number;
      radius: number;
      hue: number;
      seed: number;
      alpha: number;
    };

    type Ripple = {
      x: number;
      y: number;
      radius: number;
      life: number;
    };

    let particles: Particle[] = [];
    let ripples: Ripple[] = [];
    let animationFrame = 0;
    const pointer = { x: -9999, y: -9999, inside: false };

    function setCanvasSize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.min(1600, Math.max(1, Math.floor(rect.width)));
      const height = Math.min(340, Math.max(1, Math.floor(rect.height)));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      return { width, height };
    }

    function buildParticles() {
      const { width, height } = setCanvasSize();
      const previousParticles = particles;
      const particleState = particleStateRef.current;
      const previousLength = Math.max(previousParticles.length, 1);

      if (!particleState.active) {
        const particleCount = width < 640 ? 900 : 1900;
        const bandCount = Math.ceil(particleCount / 3);
        const ambientPalette = [196, 206, 218, 184, 352, 228, 278, 286];

        particles = Array.from({ length: particleCount }, (_, index) => {
          const band = index % 3;
          const progress = (Math.floor(index / 3) % bandCount) / bandCount;
          const previous = previousParticles[index % previousLength];
          const wave = Math.sin(progress * Math.PI * 4 + band * 1.7);
          const x = progress * width + (Math.random() - 0.5) * width * 0.08;
          const y =
            height * (0.42 + (band - 1) * 0.14) +
            wave * height * 0.055 +
            (Math.random() - 0.5) * height * 0.12;

          return {
            x: previous?.x ?? x,
            y: previous?.y ?? y,
            vx: 0,
            vy: 0,
            homeX: x,
            homeY: y,
            radius: width < 640 ? 0.95 : 1.08 + Math.random() * 0.34,
            hue: ambientPalette[index % ambientPalette.length],
            seed: Math.random() * Math.PI * 2,
            alpha: 0.32 + Math.random() * 0.34,
          };
        });

        return;
      }

      const buffer = document.createElement("canvas");
      const bufferContext = buffer.getContext("2d", { willReadFrequently: true });

      if (!bufferContext) {
        return;
      }

      buffer.width = width;
      buffer.height = height;
      bufferContext.clearRect(0, 0, width, height);
      bufferContext.fillStyle = "#ffffff";
      bufferContext.textAlign = "center";
      bufferContext.textBaseline = "middle";

      const fontSize = Math.min(width / (particleState.word.length * 0.56), height * 0.72);
      bufferContext.font = `900 ${fontSize}px Kanit, Arial, sans-serif`;
      bufferContext.fillText(particleState.word, width / 2, height / 2);

      const imageData = bufferContext.getImageData(0, 0, width, height).data;
      const sampleGap = width < 640 ? 6 : 8;
      const rawTargets: Array<{ x: number; y: number }> = [];

      for (let y = 0; y < height; y += sampleGap) {
        for (let x = 0; x < width; x += sampleGap) {
          const alpha = imageData[(y * width + x) * 4 + 3];

          if (alpha > 120) {
            rawTargets.push({ x, y });
          }
        }
      }

      const maxParticles = width < 640 ? 1250 : 3200;
      const stride = Math.max(1, Math.ceil(rawTargets.length / maxParticles));
      particles = rawTargets
        .filter((_, index) => index % stride === 0)
        .map((target, index) => {
          const previous = previousParticles[index % previousLength];
          const hue = particleState.palette[index % particleState.palette.length];

          return {
            x: previous?.x ?? target.x + (Math.random() - 0.5) * width * 0.22,
            y: previous?.y ?? target.y + (Math.random() - 0.5) * height * 0.42,
            vx: 0,
            vy: 0,
            homeX: target.x,
            homeY: target.y,
            radius: width < 640 ? 1.1 : 1.45,
            hue,
            seed: Math.random() * Math.PI * 2,
            alpha: 0.72 + Math.random() * 0.28,
          };
        });
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    }

    function handlePointerLeave() {
      pointer.inside = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    function handlePointerDown(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
        return;
      }

      ripples.push({ x, y, radius: 0, life: 1 });
    }

    function draw(time: number) {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const particleState = particleStateRef.current;
      const isAmbient = !particleState.active;

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      particles.forEach((particle) => {
        if (isAmbient) {
          const drift = 0.028 + (Math.sin(particle.seed) * 0.5 + 0.5) * 0.045;
          particle.vx += drift;
          particle.vy += Math.sin(time * 0.0014 + particle.seed + particle.x * 0.012) * 0.018;
        } else {
          const homeDx = particle.homeX - particle.x;
          const homeDy = particle.homeY - particle.y;
          particle.vx += homeDx * 0.024;
          particle.vy += homeDy * 0.024;
        }

        if (pointer.inside) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const influence = Math.max(0, 1 - distance / 138);

          if (influence > 0) {
            const force = influence * influence * 7.6;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }

        ripples.forEach((ripple) => {
          const dx = particle.x - ripple.x;
          const dy = particle.y - ripple.y;
          const distance = Math.hypot(dx, dy) || 1;
          const ring = Math.abs(distance - ripple.radius);
          const influence = Math.max(0, 1 - ring / 70) * ripple.life;

          if (influence > 0) {
            particle.vx += (dx / distance) * influence * 10;
            particle.vy += (dy / distance) * influence * 10;
          }
        });

        particle.vx *= isAmbient ? 0.92 : 0.84;
        particle.vy *= isAmbient ? 0.9 : 0.84;
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (isAmbient && particle.x > width + 24) {
          particle.x = -24;
          particle.y = particle.homeY + (Math.random() - 0.5) * height * 0.08;
          particle.vx = 0;
          particle.vy = 0;
        }

        if (isAmbient && (particle.y < -24 || particle.y > height + 24)) {
          particle.y = particle.homeY;
          particle.vy = 0;
        }

        const twinkle = (isAmbient ? 54 : 58) + Math.sin(time * 0.003 + particle.seed) * (isAmbient ? 14 : 9);
        const saturation = isAmbient ? 88 : 96;
        const alpha = isAmbient ? particle.alpha * 0.82 : particle.alpha;
        context.fillStyle = `hsla(${particle.hue}, ${saturation}%, ${twinkle}%, ${alpha})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      ripples = ripples
        .map((ripple) => ({
          ...ripple,
          radius: ripple.radius + 12,
          life: ripple.life * 0.94,
        }))
        .filter((ripple) => ripple.life > 0.04 && ripple.radius < Math.max(width, height) * 1.2);

      if (pointer.inside) {
        context.globalCompositeOperation = "source-over";
        context.strokeStyle = "rgba(215, 226, 234, 0.22)";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(pointer.x, pointer.y, 34, 0, Math.PI * 2);
        context.stroke();
      }

      animationFrame = requestAnimationFrame(draw);
    }

    let resizeFrame = 0;
    function handleResize() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(buildParticles);
    }

    document.fonts?.ready.then(buildParticles);
    buildParticles();
    rebuildRef.current = buildParticles;
    animationFrame = requestAnimationFrame(draw);

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(resizeFrame);
      rebuildRef.current = () => undefined;
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <canvas
      className={`footer-talk-particles ${active ? "is-visible" : "is-ambient"}`}
      ref={canvasRef}
      aria-hidden="true"
    />
  );
}

function Footer() {
  const [activeContactId, setActiveContactId] = useState(contactMethods[0].id);
  const [particleTarget, setParticleTarget] = useState<"idle" | "talk" | string>("idle");
  const [talkHovered, setTalkHovered] = useState(false);
  const activeContact =
    contactMethods.find((method) => method.id === activeContactId) ?? contactMethods[0];
  const activeParticleContact = contactMethods.find((method) => method.id === particleTarget);
  const particleWord = activeParticleContact?.particleText ?? talkParticle.particleText;
  const particlePalette = activeParticleContact?.palette ?? talkParticle.palette;
  const particleActive = particleTarget !== "idle";

  function showContactParticles(method: ContactMethod) {
    setActiveContactId(method.id);
    setParticleTarget(method.id);
  }

  return (
    <footer id="contact">
      <div className="footer-orbit" aria-hidden="true" />
      <p>期待被有想法的人看见，也在寻找属于我的下一份机会。</p>
      <div
        className={`footer-talk-stage ${particleActive ? "is-active" : ""} ${
          talkHovered ? "is-title-hovered" : ""
        }`}
        onBlur={() => setTalkHovered(false)}
        onFocus={() => {
          setTalkHovered(true);
          setParticleTarget("talk");
        }}
        onMouseEnter={() => {
          setTalkHovered(true);
          setParticleTarget("talk");
        }}
        onMouseLeave={() => {
          setTalkHovered(false);
          setParticleTarget("idle");
        }}
      >
        <span className="footer-talk-ghost">Let&apos;s talk</span>
        <ParticleWordCanvas active={particleActive} palette={particlePalette} word={particleWord} />
        <a className="footer-talk-link" href="mailto:2656738323@qq.com">
          Let&apos;s talk
        </a>
      </div>
      <div
        className="contact-interaction"
        aria-label="联系方式粒子互动"
        onMouseLeave={() => setParticleTarget("idle")}
      >
        <div className="contact-switcher" role="tablist" aria-label="选择联系方式">
          {contactMethods.map((method) => (
            <button
              aria-selected={method.id === activeContact.id}
              className={`contact-choice ${method.id === activeContact.id ? "is-active" : ""}`}
              key={method.id}
              onClick={() => showContactParticles(method)}
              onFocus={() => showContactParticles(method)}
              onMouseEnter={() => showContactParticles(method)}
              role="tab"
              type="button"
            >
              <span>{method.label}</span>
            </button>
          ))}
        </div>
        {activeContact.href ? (
          <a className="contact-detail" href={activeContact.href}>
            {activeContact.detail} <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <span className="contact-detail">{activeContact.detail}</span>
        )}
      </div>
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
      <CustomCursor />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
