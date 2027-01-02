// ==========================================
// Angular Internationalization Documentation
// script.js
// ==========================================

// Smooth scrolling for internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ==========================================
// Active Navigation Menu Highlight
// ==========================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
    }
});

// ==========================================
// Back To Top Button
// ==========================================

const backToTop = document.createElement("button");
backToTop.innerHTML = "↑";
backToTop.id = "backToTop";
backToTop.title = "Back to top";
document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.right = "25px";
backToTop.style.bottom = "25px";
backToTop.style.width = "45px";
backToTop.style.height = "45px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.cursor = "pointer";
backToTop.style.fontSize = "20px";
backToTop.style.background = "#2563eb";
backToTop.style.color = "#ffffff";
backToTop.style.display = "none";
backToTop.style.boxShadow = "0 5px 15px rgba(0,0,0,.25)";
backToTop.style.zIndex = "999";
backToTop.style.transition = "all 0.3s ease";

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==========================================
// Dark Mode Toggle
// ==========================================

const darkButton = document.createElement("button");
darkButton.innerHTML = "🌙";
darkButton.id = "themeToggle";
darkButton.title = "Toggle Light/Dark Theme";

const headerNav = document.querySelector("header nav") || document.querySelector("header");
if (headerNav) {
    headerNav.appendChild(darkButton);
}

darkButton.style.padding = "6px 12px";
darkButton.style.border = "1px solid var(--border)";
darkButton.style.borderRadius = "6px";
darkButton.style.cursor = "pointer";
darkButton.style.fontSize = "16px";
darkButton.style.background = "var(--card)";
darkButton.style.color = "var(--text)";
darkButton.style.transition = "0.3s";

const darkTheme = {
    "--background": "#0f172a",
    "--card": "#1e293b",
    "--text": "#f8fafc",
    "--secondary": "#e2e8f0",
    "--border": "#334155",
    "--shadow": "rgba(0, 0, 0, 0.4)",
    "--badge-bg": "#1e3a8a",
    "--badge-text": "#93c5fd"
};

const lightTheme = {
    "--background": "#f8fafc",
    "--card": "#ffffff",
    "--text": "#1f2937",
    "--secondary": "#1e293b",
    "--border": "#e5e7eb",
    "--shadow": "rgba(0, 0, 0, 0.08)",
    "--badge-bg": "#dbeafe",
    "--badge-text": "#1e40af"
};

const applyTheme = (theme) => {
    Object.keys(theme).forEach(key => {
        document.documentElement.style.setProperty(key, theme[key]);
    });
};

let darkMode = localStorage.getItem("theme") === "dark";

if (darkMode) {
    applyTheme(darkTheme);
    darkButton.innerHTML = "☀️";
}

darkButton.addEventListener("click", () => {
    darkMode = !darkMode;
    if (darkMode) {
        applyTheme(darkTheme);
        darkButton.innerHTML = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        applyTheme(lightTheme);
        darkButton.innerHTML = "🌙";
        localStorage.setItem("theme", "light");
    }
});

// ==========================================
// Card Hover Animation
// ==========================================

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-6px)";
        card.style.transition = "0.3s ease";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px)";
    });
});

// ==========================================
// Footer Year Update
// ==========================================

const currentYear = new Date().getFullYear();
const footerYearEl = document.querySelector("#footerYear");
if (footerYearEl) {
    footerYearEl.textContent = currentYear;
}
