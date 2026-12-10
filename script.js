const GITHUB_USER = "NickDavid14";
const root = document.documentElement;

/* ---------- tema ---------- */
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch {}

document.getElementById("themeBtn").addEventListener("click", () => {
  const isDark =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

/* ---------- relógio (horário do Ceará) ---------- */
const clock = document.getElementById("clock");
const tick = () => {
  clock.textContent = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit", minute: "2-digit", timeZone: "America/Fortaleza",
  }).format(new Date());
};
tick();
setInterval(tick, 15000);
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.15 }
);
const observeReveals = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
observeReveals();

/* ---------- polaroid segue o mouse levemente ---------- */
const polaroid = document.getElementById("polaroid");
if (matchMedia("(hover: hover)").matches) {
  polaroid.addEventListener("mousemove", (e) => {
    const r = polaroid.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    polaroid.style.transform = `rotate(${x * 8 - 2}deg) translate(${x * 8}px, ${y * 8}px) scale(1.04)`;
  });
  polaroid.addEventListener("mouseleave", () => (polaroid.style.transform = ""));
}

/* ---------- projetos do GitHub ---------- */
const list = document.getElementById("projectList");
const note = document.getElementById("projectsNote");

const fallback = [
  { name: "Atlas", description: "Plataforma full-stack — landing page, front e back com Next.js, TypeScript e Prisma.", language: "TypeScript", html_url: `https://github.com/${GITHUB_USER}` },
  { name: "Amontada Valley", description: "Refatoração completa da página com componentes React e design no Figma.", language: "React", html_url: `https://github.com/${GITHUB_USER}` },
  { name: "Xplora Startup", description: "Landing page da startup, do Figma ao deploy.", language: "Front-end", html_url: `https://github.com/${GITHUB_USER}` },
];

const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const prettyName = (n) => n.replace(/[-_]/g, " ");

function render(repos) {
  list.innerHTML = repos.map((r, i) => `
    <a class="project reveal" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener">
      <span class="p-num">${String(i + 1).padStart(2, "0")}</span>
      <h3>${escapeHtml(prettyName(r.name))}</h3>
      <p>${escapeHtml(r.description || "Projeto no GitHub — dá uma olhada no código.")}</p>
      <span class="p-meta"><span>${escapeHtml(r.language || "code")}${r.stargazers_count ? ` · ★ ${r.stargazers_count}` : ""}</span><b>↗</b></span>
    </a>`).join("");
  observeReveals();
}

(async () => {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json())
      .filter((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USER.toLowerCase())
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 6);
    if (!repos.length) throw new Error("vazio");
    render(repos);
    note.textContent = `// ${repos.length} repositórios públicos, atualizados ao vivo pela API do GitHub`;
  } catch {
    render(fallback);
    note.textContent = "// destaques da minha trajetória";
  }
})();

/* ---------- copiar e-mail ---------- */
const emailBtn = document.getElementById("emailBtn");
const hint = document.getElementById("emailHint");
emailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailBtn.dataset.email);
    hint.textContent = "copiado! ✓";
  } catch {
    location.href = `mailto:${emailBtn.dataset.email}`;
  }
  setTimeout(() => (hint.textContent = "clique pra copiar"), 2200);
});

/* ---------- terminal easter egg ---------- */
const term = document.getElementById("term");
const out = document.getElementById("termOut");
const form = document.getElementById("termForm");
const input = document.getElementById("termInput");

const commands = {
  help: () => "comandos: whoami · stack · exp · contato · github · linkedin · clear · sudo",
  whoami: () => "Nicolas David — dev de software, estudante de Eng. de Computação na UFC, Ceará.",
  stack: () => "React · Next.js · TypeScript · Node.js · Express · Fastify · Prisma · Supabase · Tailwind · Python",
  exp: () => "Atlas (full-stack) → Amontada Valley (front-end) → Xplora Startup (estágio front-end)",
  contato: () => 'e-mail: <a href="mailto:nickdavid.dev@gmail.com">nickdavid.dev@gmail.com</a>',
  github: () => { window.open(`https://github.com/${GITHUB_USER}`, "_blank", "noopener"); return "abrindo github…"; },
  linkedin: () => { window.open("https://www.linkedin.com/in/nicolas-david-aab005300/", "_blank", "noopener"); return "abrindo linkedin…"; },
  sudo: () => "permissão negada. mas dá pra me contratar sem sudo 😉",
  clear: () => { out.innerHTML = ""; return null; },
};

const print = (html) => { out.insertAdjacentHTML("beforeend", html + "\n"); out.scrollTop = out.scrollHeight; };

function openTerm() {
  term.hidden = false;
  if (!out.textContent) print('bem-vindo! digite <span class="cmd">help</span> pra começar.');
  input.focus();
}
document.getElementById("termToggle").addEventListener("click", openTerm);
document.getElementById("termClose").addEventListener("click", () => (term.hidden = true));
document.addEventListener("keydown", (e) => {
  if (e.key === "`" && document.activeElement !== input) { e.preventDefault(); term.hidden ? openTerm() : (term.hidden = true); }
  if (e.key === "Escape") term.hidden = true;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const cmd = input.value.trim().toLowerCase();
  input.value = "";
  if (!cmd) return;
  print(`<span class="cmd">$ ${escapeHtml(cmd)}</span>`);
  const fn = commands[cmd];
  const result = fn ? fn() : `comando não encontrado: ${escapeHtml(cmd)}. tente "help".`;
  if (result) print(result);
});
