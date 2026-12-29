const $ = (selector) => document.querySelector(selector);
const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// ---------- Projects and filter ----------
const TYPES = ["All", ...new Set(PROJECTS.map((p) => p.type))];

function showProjects(type) {
  $("#tiles").innerHTML = PROJECTS.filter((p) => type === "All" || p.type === type).map((p) => `
    <li><a class="tile" href="https://github.com/soun059/${p.repo}">
      <span class="badge">${icon(p.icon)}</span>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
      <span class="tech">${p.tech}</span>
    </a></li>`).join("");
  document.querySelectorAll("#filters button").forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === type));
}

$("#filters").innerHTML = TYPES.map((t) => `<button type="button">${t}</button>`).join("");
$("#filters").addEventListener("click", (e) => {
  if (e.target.matches("button")) showProjects(e.target.textContent);
});
showProjects("All");

// ---------- Experience ----------
$("#jobs").innerHTML = EXPERIENCE.map((x) => `
  <li>
    <span class="badge">${icon(x.icon)}</span>
    <div>
      <h3>${x.title}</h3>
      <p>${x.place}</p>
      ${x.text && `<p class="did">${x.text}</p>`}
      ${x.tech && `<p class="tech">${x.tech}</p>`}
    </div>
    <span class="when">${x.when}</span>
  </li>`).join("");

// ---------- Light and dark theme ----------
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);

function updateThemeButton() {
  $("#theme .pill").innerHTML = icon(isDark() ? "light_mode" : "dark_mode");
  $("#theme .label").textContent = isDark() ? "Light" : "Dark";
}
$("#theme").addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* storage is blocked */ }
  updateThemeButton();
});
systemDark.addEventListener("change", updateThemeButton);
updateThemeButton();

// ---------- Keep the address clean: scroll without adding "#projects" to it ----------
const cleanAddress = () => {
  if (location.hash) history.replaceState(null, "", location.pathname);
};
document.querySelectorAll('nav a, main a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    $(a.hash).scrollIntoView();
    cleanAddress();
  }));
addEventListener("load", () => setTimeout(cleanAddress, 100));

// ---------- Highlight the current section in the navigation ----------
const links = [...document.querySelectorAll("nav a")];
const sections = links.map((a) => $(a.hash));

function markCurrent() {
  const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
  if (atEnd && scrollY > 0) current = links.length - 1;
  links.forEach((a, i) => (i === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
addEventListener("scroll", markCurrent, { passive: true });
addEventListener("resize", markCurrent);
markCurrent();
