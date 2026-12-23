if (document.documentElement.classList.contains("motion-enabled")) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);

      visibleEntries.forEach((entry, index) => {
        const element = entry.target as HTMLElement;
        const delay = Math.min(index * 30, 90);

        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.classList.add("is-visible");
        observer.unobserve(element);
      });
    },
    { rootMargin: "0px 0px 24px 0px" }
  );

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
    observer.observe(element);
  });
}
