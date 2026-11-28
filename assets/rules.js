(() => {
  const body = document.querySelector("#docBody");
  const toc = document.querySelector("#tocNav");
  const tocContainer = document.querySelector("#docToc");
  const tocCount = document.querySelector("#tocCount");
  const backToTop = document.querySelector("#backToTop");
  const toast = document.querySelector("#toast");

  if (!body || !toc) return;

  if (window.matchMedia("(max-width: 820px)").matches) {
    document.querySelector("#docToc")?.removeAttribute("open");
  }

  const headings = Array.from(body.querySelectorAll("h2, h3"));
  const usedIds = new Set();
  let sectionIndex = 0;
  let subIndex = 0;

  const sanitize = (value) => value
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  headings.forEach((heading) => {
    const isSection = heading.tagName === "H2";
    if (isSection) {
      sectionIndex += 1;
      subIndex = 0;
    } else {
      subIndex += 1;
    }

    const base = sanitize(heading.textContent) || (isSection ? `section-${sectionIndex}` : `subsection-${subIndex}`);
    let id = `${isSection ? "section" : "section"}-${isSection ? sectionIndex : `${sectionIndex}-${subIndex}`}-${base}`;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${base}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    heading.id = id;

    const anchor = document.createElement("a");
    anchor.className = "heading-anchor";
    anchor.href = `#${id}`;
    anchor.setAttribute("aria-label", `复制“${heading.textContent.trim()}”章节定位`);
    anchor.textContent = "#";
    heading.append(anchor);

    const link = document.createElement("a");
    link.href = `#${id}`;
    link.dataset.target = id;
    link.textContent = heading.textContent.replace(/\s*#\s*$/, "").trim();
    if (!isSection) {
      link.classList.add("is-sub");
      link.dataset.parent = String(sectionIndex);
    }
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 820px)").matches) tocContainer.removeAttribute("open");
    });
    toc.append(link);
  });

  if (tocCount) tocCount.textContent = `${sectionIndex} 章`;

  body.querySelectorAll("table").forEach((table, index) => {
    if (table.parentElement?.classList.contains("table-wrap")) return;
    const wrapper = document.createElement("div");
    wrapper.className = "table-wrap";
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", `可横向滚动的规则表格 ${index + 1}`);
    table.before(wrapper);
    wrapper.append(table);
  });

  const tocLinks = Array.from(toc.querySelectorAll("a"));
  const sectionHeadings = headings.filter((heading) => heading.tagName === "H2");
  let activeId = "";

  const updateActiveSection = () => {
    const marker = window.scrollY + 130;
    let current = sectionHeadings[0];
    sectionHeadings.forEach((heading) => {
      if (heading.offsetTop <= marker) current = heading;
    });
    if (!current || current.id === activeId) return;
    activeId = current.id;
    tocLinks.forEach((link) => {
      const isActive = link.dataset.target === activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const updateBackToTop = () => {
    backToTop?.classList.toggle("is-visible", window.scrollY > 720);
    updateActiveSection();
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  };

  document.querySelector("#printRules")?.addEventListener("click", () => window.print());

  document.querySelector("#copyRulesLink")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("文档链接已复制");
    } catch {
      showToast("浏览器未允许复制，请复制地址栏链接");
    }
  });

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ block: "start" }), 50);
    }
  }
})();
