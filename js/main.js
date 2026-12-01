"use strict";

const header = document.querySelector(".site-header");
const nav = header?.querySelector(".navbar-collapse");
const toggle = header?.querySelector(".navbar-toggler");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const collapse = nav && toggle && window.bootstrap?.Collapse
    ? new window.bootstrap.Collapse(nav, { toggle: false })
    : null;
const mobile = window.matchMedia("(max-width: 991.98px)");

if (collapse) {
    header.setAttribute("data-collapse-ready", "");
    toggle.hidden = false;
}

function fragmentTarget(url) {
    if (!url.hash || url.origin !== location.origin || url.search !== location.search) return null;
    const normalize = (path) => path.replace(/\/index\.html$/, "/");
    if (normalize(url.pathname) !== normalize(location.pathname)) return null;
    try {
        return document.getElementById(decodeURIComponent(url.hash.slice(1)));
    } catch {
        return null;
    }
}

let headerOffset = 0;
function updateHeaderOffset() {
    const expanded = mobile.matches && nav?.classList.contains("show");
    const sticky = header && getComputedStyle(header).position === "sticky";
    if (expanded && sticky && headerOffset) return;
    headerOffset = sticky ? header.offsetHeight : 0;
    document.documentElement.style.setProperty("--header-offset", headerOffset + "px");
}

if (header) {
    updateHeaderOffset();
    if ("ResizeObserver" in window) new ResizeObserver(updateHeaderOffset).observe(header);
    window.addEventListener("resize", updateHeaderOffset);
}

function jumpTo(target, hash) {
    if (!target.hasAttribute("tabindex") && !target.matches("a[href],button,input,select,textarea")) {
        target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
    if (location.hash !== hash) history.pushState(null, "", hash);
    target.scrollIntoView({ behavior: motion.matches ? "instant" : "smooth" });
}

document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey || link.hasAttribute("download") || link.target) return;

    const targetUrl = new URL(link.href);
    const target = fragmentTarget(targetUrl);
    const closeMenu = collapse && mobile.matches && nav.classList.contains("show") && header.contains(link);
    if (closeMenu) collapse.hide();
    if (!target || link.classList.contains("skip-link")) return;
    event.preventDefault();
    jumpTo(target, targetUrl.hash);
});

const backToTop = document.querySelector(".back-to-top");
const navTargets = Array.from(nav?.querySelectorAll(".nav-link") ?? [])
    .map((link) => ({ link, target: fragmentTarget(new URL(link.href)) }))
    .filter(({ target }) => target);

function updateScrollState() {
    if (backToTop) backToTop.hidden = window.scrollY <= 300;
    if (!navTargets.length) return;
    const threshold = headerOffset + Math.min(140, window.innerHeight * 0.2);
    let current = navTargets[0];
    for (const entry of navTargets) {
        if (entry.target.getBoundingClientRect().top <= threshold) current = entry;
    }
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = navTargets.at(-1);
    }
    for (const entry of navTargets) {
        const active = entry === current;
        entry.link.classList.toggle("active", active);
        if (active) entry.link.setAttribute("aria-current", "location");
        else entry.link.removeAttribute("aria-current");
    }
}

let scrollFrame = 0;
window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScrollState();
    });
}, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();

function initializeProjectFilters() {
    const filters = document.querySelector("[data-project-filters]");
    const cards = Array.from(document.querySelectorAll("[data-project-categories]"));
    if (!filters || !cards.length) return;

    const buttons = Array.from(filters.querySelectorAll("button[data-filter]"));
    const count = document.querySelector("[data-project-count]");
    filters.hidden = false;
    for (const button of buttons) {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;
            let visible = 0;
            for (const card of cards) {
                card.hidden = filter !== "all" && !card.dataset.projectCategories.split(" ").includes(filter);
                if (!card.hidden) visible++;
            }
            for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
            if (count) count.textContent = visible + (visible === 1 ? " project shown" : " projects shown");
        });
    }
}

function initializeTabs() {
    const section = document.querySelector("[data-tabs]");
    const tablist = section?.querySelector("[role='tablist']");
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll("[role='tab']"));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    if (!tabs.length || panels.some((panel) => !panel)) return;

    function activate(index) {
        tabs.forEach((tab, position) => {
            const selected = position === index;
            tab.classList.toggle("active", selected);
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[position].hidden = !selected;
        });
    }

    tabs.forEach((tab, index) => {
        panels[index].setAttribute("role", "tabpanel");
        panels[index].setAttribute("aria-labelledby", tab.id);
        panels[index].tabIndex = 0;
        tab.addEventListener("click", () => activate(index));
        tab.addEventListener("keydown", (event) => {
            const positions = {
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1
            };
            const next = positions[event.key];
            if (!Number.isInteger(next)) return;
            event.preventDefault();
            activate(next);
            tabs[next].focus();
        });
    });
    activate(0);
    tablist.hidden = false;
}

function initializeGallery() {
    const gallery = document.querySelector("[data-gallery]");
    const viewer = document.getElementById("screenshot-viewer");
    if (!gallery || !viewer || !window.bootstrap?.Modal) return;

    const links = Array.from(gallery.querySelectorAll("a[data-screenshot]"));
    if (!links.length) return;

    const modal = new window.bootstrap.Modal(viewer);
    const image = viewer.querySelector(".viewer-image");
    const caption = viewer.querySelector("[data-screenshot-caption]");
    let index = 0;
    let opener;

    function showScreenshot(next) {
        index = (next + links.length) % links.length;
        const link = links[index];
        const thumbnail = link.querySelector("img");
        image.width = Number(thumbnail.getAttribute("width"));
        image.height = Number(thumbnail.getAttribute("height"));
        image.alt = thumbnail.alt;
        image.src = link.href;
        caption.textContent = (index + 1) + " of " + links.length + " · " + link.dataset.caption;
    }

    gallery.addEventListener("click", (event) => {
        const link = event.target.closest("a[data-screenshot]");
        if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey
            || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        showScreenshot(links.indexOf(link));
        modal.show(link);
    });

    viewer.querySelectorAll("[data-screenshot-step]").forEach((button) => {
        button.hidden = links.length < 2;
        button.addEventListener("click", () => showScreenshot(index + Number(button.dataset.screenshotStep)));
    });
    viewer.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showScreenshot(index + (event.key === "ArrowLeft" ? -1 : 1));
        }
    });
    viewer.addEventListener("shown.bs.modal", () => viewer.querySelector(".btn-close").focus());
    viewer.addEventListener("hidden.bs.modal", () => {
        image.removeAttribute("src");
        opener?.focus();
    });
}

initializeProjectFilters();
initializeTabs();
initializeGallery();
