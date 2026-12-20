import { useEffect, useState } from "react";

export function usePortfolioEffects() {
  const [activeSection, setActiveSection] = useState("overview");
  const [ultrasonic, setUltrasonic] = useState({ cm: 42, status: "Clear Path", color: "var(--emerald)", ratio: 42 / 120 });

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], footer[id]");
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { threshold: 0.35 });
    sections.forEach((section) => navObserver.observe(section));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting));
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const heroStage = document.getElementById("heroStage");
    const parallaxCards = heroStage?.querySelectorAll(".parallax-card");
    const onMouseMove = (event) => {
      if (!heroStage || !parallaxCards) return;
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      parallaxCards.forEach((card) => {
        const depth = Number(card.dataset.depth || 20);
        card.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    };
    const resetParallax = () => parallaxCards?.forEach((card) => { card.style.transform = "translate3d(0,0,0)"; });
    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (heroStage && supportsFinePointer) {
      heroStage.addEventListener("mousemove", onMouseMove);
      heroStage.addEventListener("mouseleave", resetParallax);
    }

    const giantNameWrap = document.getElementById("giantNameWrap");
    const onSpotlightMove = (event) => {
      if (!giantNameWrap) return;
      const rect = giantNameWrap.getBoundingClientRect();
      giantNameWrap.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      giantNameWrap.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };
    giantNameWrap?.addEventListener("mousemove", onSpotlightMove);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const timeline = document.getElementById("timeline");
        const timelineProgress = document.getElementById("timelineProgress");
        if (timeline && timelineProgress) {
          const rect = timeline.getBoundingClientRect();
          const progressed = Math.min(Math.max(window.innerHeight * 0.65 - rect.top, 0), rect.height);
          timelineProgress.style.height = `${rect.height > 0 ? (progressed / rect.height) * 100 : 0}%`;
        }
        const footer = document.getElementById("contact");
        const giantNameText = document.getElementById("giantNameText");
        if (footer && giantNameText) {
          const rect = footer.getBoundingClientRect();
          const progress = Math.min(Math.max((window.innerHeight - rect.top) / rect.height, 0), 1);
          giantNameText.style.transform = `translateY(${(1 - progress) * 42}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      navObserver.disconnect(); revealObserver.disconnect();
      heroStage?.removeEventListener("mousemove", onMouseMove);
      heroStage?.removeEventListener("mouseleave", resetParallax);
      giantNameWrap?.removeEventListener("mousemove", onSpotlightMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const updateUltrasonic = (clientX, element) => {
    const rect = element.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const cm = Math.round(5 + ratio * 115);
    const state = cm < 20
      ? { status: "BRAKE / STOP", color: "var(--rose)" }
      : cm < 45
        ? { status: "Obstacle Nearby", color: "var(--amber)" }
        : { status: "Clear Path", color: "var(--emerald)" };
    setUltrasonic({ cm, ratio, ...state });
  };
  return { activeSection, ultrasonic, updateUltrasonic };
}

export function useToast() {
  const [toasts, setToasts] = useState([]);
  const showToast = (message) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 2900);
  };
  return { toasts, showToast };
}
