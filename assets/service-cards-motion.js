const root = document.querySelector("#root");

if (root) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const activeCards = new Map();

  const bindServiceCards = () => {
    root.classList.add("site-card-motion-enabled");
    const cards = new Set(root.querySelectorAll('[data-slot="card"]'));

    for (const [card, cleanup] of activeCards) {
      if (!cards.has(card)) {
        cleanup();
        activeCards.delete(card);
      }
    }

    for (const card of cards) {
      if (activeCards.has(card)) {
        continue;
      }

      card.classList.add("service-card-motion");
      const icon = card.querySelector(".site-icon");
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

      activeCards.set(card, () => {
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
  };

  const observer = new MutationObserver(bindServiceCards);
  observer.observe(root, { childList: true, subtree: true });
  bindServiceCards();
}
