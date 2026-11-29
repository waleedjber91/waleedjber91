const root = document.querySelector("#root");

if (root) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeSection = null;
  let cleanupSection = null;

  const bindServiceCards = () => {
    const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
    const heading = pathname === "/"
      ? [...root.querySelectorAll("main h2")].find(
          (element) => element.textContent.trim() === "What We Do",
        )
      : null;
    const section = heading?.closest("section") ?? null;

    if (section === activeSection) {
      return;
    }

    cleanupSection?.();
    cleanupSection = null;
    activeSection = section;

    if (!section) {
      return;
    }

    section.classList.add("what-we-do-motion");
    const cards = [...section.querySelectorAll('[data-slot="card"]')];
    const cleanupCardHandlers = [];

    for (const card of cards) {
      card.classList.add("service-card-motion");
      const icon = card.querySelector('[data-slot="card-header"] > div:first-child');
      icon?.classList.add("service-card-icon-motion");

      const updatePointerPosition = (event) => {
        if (reducedMotion.matches) {
          return;
        }

        const bounds = card.getBoundingClientRect();
        card.style.setProperty("--service-pointer-x", `${event.clientX - bounds.left}px`);
        card.style.setProperty("--service-pointer-y", `${event.clientY - bounds.top}px`);
      };

      let touchReleaseTimer = 0;
      const activateTouchState = (event) => {
        if (event.pointerType !== "touch") {
          return;
        }

        updatePointerPosition(event);
        card.classList.add("service-touch-active");
        window.clearTimeout(touchReleaseTimer);
      };

      const releaseTouchState = (event) => {
        if (event.pointerType !== "touch") {
          return;
        }

        window.clearTimeout(touchReleaseTimer);
        touchReleaseTimer = window.setTimeout(() => {
          card.classList.remove("service-touch-active");
        }, 700);
      };

      card.addEventListener("pointermove", updatePointerPosition, { passive: true });
      card.addEventListener("pointerdown", activateTouchState, { passive: true });
      card.addEventListener("pointerup", releaseTouchState, { passive: true });
      card.addEventListener("pointercancel", releaseTouchState, { passive: true });

      cleanupCardHandlers.push(() => {
        window.clearTimeout(touchReleaseTimer);
        card.removeEventListener("pointermove", updatePointerPosition);
        card.removeEventListener("pointerdown", activateTouchState);
        card.removeEventListener("pointerup", releaseTouchState);
        card.removeEventListener("pointercancel", releaseTouchState);
        card.classList.remove("service-card-motion", "service-touch-active");
        icon?.classList.remove("service-card-icon-motion");
        card.style.removeProperty("--service-pointer-x");
        card.style.removeProperty("--service-pointer-y");
      });
    }

    cleanupSection = () => {
      cleanupCardHandlers.forEach((cleanup) => cleanup());
      section.classList.remove("what-we-do-motion");
    };
  };

  const observer = new MutationObserver(bindServiceCards);
  observer.observe(root, { childList: true, subtree: true });
  bindServiceCards();
}
