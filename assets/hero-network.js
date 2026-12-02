const root = document.querySelector("#root");

if (root) {
  let activeHero = null;
  let cleanupHero = null;

  const attachNetwork = () => {
    const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
    const hero = pathname === "/"
      ? root.querySelector("main .site-page > .site-hero") ||
        root.querySelector("main > div > section:first-child")
      : null;

    if (hero === activeHero) {
      return;
    }

    cleanupHero?.();
    cleanupHero = null;
    activeHero = hero;

    if (!hero) {
      return;
    }

    const content = hero.firstElementChild;
    if (!content) {
      activeHero = null;
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.className = "hero-network-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
    content.classList.add("hero-network-content");

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      canvas.remove();
      content.classList.remove("hero-network-content");
      activeHero = null;
      return;
    }

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let scale = 1;
    let frameId = 0;
    let lastFrame = 0;
    let isVisible = true;
    let particles = [];

    const createParticles = () => {
      const count = Math.max(16, Math.min(72, Math.round((width * height) / 20000)));
      particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 5 + Math.random() * 7;

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1 + Math.random() * 0.7,
          depth: 0.55 + Math.random() * 0.45,
        };
      });
    };

    const resize = () => {
      const bounds = hero.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      createParticles();
      draw();
    };

    const draw = () => {
      if (!width || !height) {
        return;
      }

      const isDark = document.documentElement.classList.contains("dark");
      const particleColor = isDark ? "90, 165, 255" : "15, 105, 190";
      const connectionDistance = width < 600 ? 94 : 126;
      const connectionDistanceSquared = connectionDistance * connectionDistance;

      context.clearRect(0, 0, width, height);

      const haze = context.createRadialGradient(
        width * 0.5,
        height * 0.28,
        0,
        width * 0.5,
        height * 0.28,
        Math.max(width, height) * 0.72,
      );
      haze.addColorStop(0, isDark ? "rgba(25, 88, 170, 0.12)" : "rgba(45, 130, 220, 0.045)");
      haze.addColorStop(1, "rgba(30, 100, 190, 0)");
      context.fillStyle = haze;
      context.fillRect(0, 0, width, height);

      context.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const neighbor = particles[j];
          const dx = particle.x - neighbor.x;
          const dy = particle.y - neighbor.y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared < connectionDistanceSquared) {
            const strength = 1 - Math.sqrt(distanceSquared) / connectionDistance;
            context.strokeStyle = `rgba(${particleColor}, ${strength * (isDark ? 0.2 : 0.14)})`;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(neighbor.x, neighbor.y);
            context.stroke();
          }
        }
      }

      for (const particle of particles) {
        const glow = isDark ? 0.8 : 0.55;
        context.beginPath();
        context.fillStyle = `rgba(${particleColor}, ${glow * particle.depth})`;
        context.shadowColor = `rgba(${particleColor}, ${glow})`;
        context.shadowBlur = isDark ? 9 : 6;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
    };

    const animate = (timestamp) => {
      frameId = 0;
      if (!isVisible || document.hidden || motionPreference.matches) {
        return;
      }

      if (timestamp - lastFrame >= 33) {
        const elapsed = Math.min((timestamp - (lastFrame || timestamp)) / 1000, 0.05);
        lastFrame = timestamp;

        for (const particle of particles) {
          particle.x += particle.vx * elapsed;
          particle.y += particle.vy * elapsed;
          if (particle.x < -4) particle.x = width + 4;
          if (particle.x > width + 4) particle.x = -4;
          if (particle.y < -4) particle.y = height + 4;
          if (particle.y > height + 4) particle.y = -4;
        }
        draw();
      }

      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!frameId && isVisible && !document.hidden && !motionPreference.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const updateMotion = () => {
      if (motionPreference.matches) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        draw();
      } else {
        startAnimation();
      }
    };

    const updateVisibility = () => {
      if (document.hidden || !isVisible) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        startAnimation();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      updateVisibility();
    });
    intersectionObserver.observe(hero);

    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    motionPreference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    resize();
    startAnimation();

    cleanupHero = () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      motionPreference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      canvas.remove();
      content.classList.remove("hero-network-content");
    };
  };

  const observer = new MutationObserver(attachNetwork);
  observer.observe(root, { childList: true, subtree: true });
  attachNetwork();
}
