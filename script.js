const WHATSAPP = "554497554176";

const PLANS = [
  {
    id: "essencial",
    name: "Essencial",
    price: [79, 90],
    description: "Suporte remoto ilimitado para empresas em crescimento.",
    details:
      "Para quem ainda não tem um processo estruturado de TI e sente que os problemas se acumulam sem prioridade clara. Na prática: abertura de chamado ilimitada por e-mail/WhatsApp, com atendimento remoto sem custo adicional por chamado. Fazemos o levantamento e a organização física dos equipamentos existentes (cabos, rede, etiquetagem), e aplicamos uma rotina básica de manutenção preventiva mensal, pra evitar que travamentos e lentidão virem parada de trabalho. Cobre também a configuração de impressoras compartilhadas e suporte à conta de e-mail corporativa. As 2 visitas técnicas mensais incluídas são reservadas pra o que exige presença física (troca de peça, cabeamento, instalação).",
    features: [
      "Suporte Remoto ilimitado",
      "Prioridade em suporte",
      "Organização física de Equipamentos",
      "Ações Preventivas Essenciais",
      "Suporte a e-mails",
      "Configurações de impressoras",
      "Até 2 visitas técnicas locais mensais",
    ],
  },
  {
    id: "profissional",
    name: "Profissional",
    price: [94, 90],
    featured: true,
    description: "Tudo do Essencial, com maior cobertura operacional e segurança.",
    details:
      "Indicado quando a operação já depende de vários equipamentos e uma parada de rede ou uma falha de segurança tem custo real. Além de tudo do Essencial, mantemos um inventário atualizado de máquinas e licenças (o que existe, onde está, e quando precisa de atenção), com antivírus gerenciado centralmente: os alertas chegam pra nossa equipe, não só pra tela do funcionário. Bloqueamos instalação de programas não autorizados na rede, damos suporte à estrutura de rede cabeada e Wi-Fi, e oferecemos consultoria pontual quando vocês avaliarem trocar ou adicionar alguma tecnologia. 4 visitas técnicas mensais incluídas.",
    inherits: "Tudo do Essencial, mais:",
    features: [
      "Gestão de Ativos e Inventário",
      "Gestão de Segurança",
      "Consultoria para novas tecnologias",
      "Antivírus Gerenciado",
      "Suporte a Rede Cabo e Wi-Fi",
      "Controle de programas não autorizados",
      "Até 4 visitas técnicas locais mensais",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: [114, 90],
    description: "Gestão completa com governança, backup e suporte premium.",
    details:
      "Pensado pra empresas onde perder dados ou ficar exposto legalmente não é uma opção. Cobre tudo do Profissional, e adiciona backup em nuvem com testes reais de restauração periódicos: não adianta ter backup se, na hora H, o arquivo não abre ou não restaura. Firewall gerenciado além do antivírus, e consultoria de adequação à LGPD (o que muitas empresas pequenas ainda deixam passar e pode gerar multa). Governança de TI significa que temos visibilidade e relatório do que está acontecendo na sua infraestrutura, não só reação a problema. 8 visitas técnicas mensais e prioridade de atendimento acima dos outros planos.",
    inherits: "Tudo do Profissional, mais:",
    features: [
      "Governança",
      "Backup e Nuvem",
      "Testes de restauração de backup",
      "Antivírus e Firewall",
      "Consultoria LGPD",
      "Até 8 visitas técnicas locais mensais",
    ],
  },
];

PLANS.forEach((p) => (p.value = p.price[0] + p.price[1] / 100));

const LOGOS = [
  ["windows11", "Windows"],
  ["microsoftoffice", "Microsoft 365"],
  ["microsoftteams", "Microsoft Teams"],
  ["googledrive", "Google Drive"],
  ["apple", "Apple"],
  ["linux", "Linux"],
  ["hp", "HP"],
  ["dell", "Dell"],
  ["tplink", "TP-Link"],
  ["ubiquiti", "Ubiquiti"],
  ["fortinet", "Fortinet"],
  ["bitdefender", "Bitdefender"],
  ["anydesk", "AnyDesk"],
  ["teamviewer", "TeamViewer"],
];

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

const svg = (name) =>
  `<svg class="ic" viewBox="${name.startsWith("logo-") ? "0 0 24 24" : "0 0 256 256"}" fill="currentColor" aria-hidden="true">${window.ICONS[name] || ""}</svg>`;
const hydrateIcons = (scope = document) => $$("[data-i]", scope).forEach((el) => (el.innerHTML = svg(el.dataset.i)));
const waUrl = (text) => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(text)}`;

let lenis = null;

/* ---------- Render ---------- */
function renderPlans() {
  $("#plans").innerHTML = PLANS.map(
    (p) => `
    <article class="plan${p.featured ? " is-featured" : ""}">
      <div class="plan-card">
        <div class="plan-top">
          <h3 class="plan-name">${p.name}</h3>
          ${p.featured ? '<span class="badge">Mais popular</span>' : ""}
        </div>
        <p class="plan-desc">${p.description}</p>
        <div class="price">
          <span class="sr">${brl.format(p.value)} por mês, por equipamento, a partir de 5 equipamentos</span>
          <span class="price-cur" aria-hidden="true">R$</span>
          <span class="price-int" aria-hidden="true" data-count="${p.price[0]}">${p.price[0]}</span>
          <span class="price-dec" aria-hidden="true">,${p.price[1]}</span>
          <span class="price-per" aria-hidden="true">/mês</span>
        </div>
        <p class="price-note">por equipamento, a partir de 5 equipamentos</p>
        <div class="plan-divider"></div>
        <ul class="features">
          ${p.inherits ? `<li class="inherit">${p.inherits}</li>` : ""}
          ${p.features.map((f) => `<li><span class="fi">${svg("check")}</span><span>${f}</span></li>`).join("")}
        </ul>
        <div class="plan-actions">
          <button class="btn btn-primary" data-magnetic data-select="${p.id}">
            ${p.featured ? "Escolher Profissional" : "Selecionar plano"}
            <span class="btn-ic">${svg("arrow-up-right")}</span>
          </button>
          <button class="btn btn-outline" data-details="${p.id}">Ver mais detalhes</button>
        </div>
      </div>
    </article>`
  ).join("");
}

function renderLogos() {
  const items = LOGOS.map(
    ([slug, label]) => `<span class="logo-item" role="img" aria-label="${label}" title="${label}">${svg("logo-" + slug)}</span>`
  ).join("");
  const hidden = items.replace(/role="img" aria-label="[^"]*" title="[^"]*"/g, 'aria-hidden="true"');
  $("#marquee-track").innerHTML = items + hidden + hidden + hidden;
}

/* ---------- Calculator ---------- */
const qtyRange = $("#qty-range");
const qtyOut = $("#qty-out");
const amtState = {};
let qty = 12;

function renderCalcRows() {
  $("#calc-rows").innerHTML = PLANS.map(
    (p) => `
    <li>
      <button type="button" class="calc-row${p.featured ? " is-featured" : ""}" data-select="${p.id}">
        <span>
          <strong>${p.name}${p.featured ? '<span class="tag">Mais popular</span>' : ""}</strong>
          <small>${brl.format(p.value)} por equipamento</small>
        </span>
        <span class="amt" data-amt="${p.id}">${brl.format(p.value * qty)}</span>
        <span class="go">${svg("arrow-up-right")}</span>
      </button>
    </li>`
  ).join("");
  PLANS.forEach((p) => (amtState[p.id] = { v: p.value * qty }));
}

function setQty(n) {
  qty = clamp(Math.round(n) || 5, 5, 60);
  qtyRange.value = qty;
  qtyRange.style.setProperty("--p", ((qty - 5) / 55) * 100 + "%");
  qtyOut.textContent = qty;
  PLANS.forEach((p) => {
    const el = $(`[data-amt="${p.id}"]`);
    const target = p.value * qty;
    if (!window.gsap || reduce) {
      el.textContent = brl.format(target);
      return;
    }
    gsap.to(amtState[p.id], {
      v: target,
      duration: 0.6,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => (el.textContent = brl.format(amtState[p.id].v)),
    });
  });
}

qtyRange.addEventListener("input", () => setQty(+qtyRange.value));
$("#qty-minus").addEventListener("click", () => setQty(qty - 1));
$("#qty-plus").addEventListener("click", () => setQty(qty + 1));

/* ---------- Dialogs ---------- */
const detail = $("#detail");
const request = $("#request");
const form = $("#request-form");
let currentPlan = null;

function openDialog(dlg) {
  dlg.showModal();
  lenis && lenis.stop();
}

function openDetails(plan) {
  currentPlan = plan;
  $("#detail-kicker").textContent = plan.featured ? "Plano mais popular" : "Plano";
  $("#detail-title").textContent = plan.name;
  $("#detail-price").innerHTML = `<strong>${brl.format(plan.value)}</strong> por mês, por equipamento (a partir de 5 equipamentos)`;
  $("#detail-text").textContent = plan.details;
  const items = (plan.inherits ? [plan.inherits.replace(", mais:", "")] : []).concat(plan.features);
  $("#detail-features").innerHTML = items.map((f) => `<li><span class="fi">${svg("check")}</span><span>${f}</span></li>`).join("");
  openDialog(detail);
}

function openRequest(plan) {
  currentPlan = plan;
  form.reset();
  $$(".field-error", form).forEach((e) => (e.textContent = ""));
  $$("input", form).forEach((i) => i.classList.remove("is-invalid"));
  form.elements.qty.value = qty;
  $("#request-kicker").textContent = `Solicitar plano ${plan.name}`;
  if (detail.open) detail.close();
  openDialog(request);
  setTimeout(() => form.elements.name.focus(), 80);
}

[detail, request].forEach((dlg) => {
  dlg.addEventListener("close", () => lenis && lenis.start());
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dlg.addEventListener("click", (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const inside = r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right;
      if (!inside) dlg.close();
    });
  }
});

const messages = {
  name: "Informe seu nome completo.",
  company: "Informe o nome da empresa.",
  email: "Informe um e-mail válido.",
  phone: "Informe um WhatsApp com DDD.",
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  let firstInvalid = null;
  Object.keys(messages).forEach((key) => {
    const input = form.elements[key];
    let valid = input.value.trim() !== "";
    if (key === "email") valid = valid && input.checkValidity();
    if (key === "phone") valid = input.value.replace(/\D/g, "").length >= 10;
    input.classList.toggle("is-invalid", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    $(`[data-error="${key}"]`, form).textContent = valid ? "" : messages[key];
    if (!valid) {
      ok = false;
      firstInvalid = firstInvalid || input;
    }
  });
  const qtyInput = form.elements.qty;
  const qtyBad = qtyInput.value.trim() !== "" && +qtyInput.value < 5;
  qtyInput.classList.toggle("is-invalid", qtyBad);
  $('[data-error="qty"]', form).textContent = qtyBad ? "A contratação começa em 5 equipamentos." : "";
  if (qtyBad) {
    ok = false;
    firstInvalid = firstInvalid || qtyInput;
  }
  if (!ok) return void firstInvalid.focus();

  const v = (k) => form.elements[k].value.trim();
  const lines = [
    "Olá! Gostaria de solicitar o suporte de TI.",
    "",
    `*Plano Escolhido:* ${currentPlan.name}`,
    "",
    `*Nome:* ${v("name")}`,
    "",
    `*Empresa:* ${v("company")}`,
    "",
    `*E-mail:* ${v("email")}`,
    "",
    `*Telefone:* ${v("phone")}`,
  ];
  if (v("qty")) lines.push("", `*Equipamentos (aprox.):* ${v("qty")}`);
  window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  request.close();
});

form.elements.phone.addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 11);
  let out = d;
  if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  e.target.value = out;
});

/* ---------- Global clicks ---------- */
const menu = $("#menu");
const burger = $("#burger");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menu.setAttribute("aria-hidden", String(!open));
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  if (lenis) open ? lenis.stop() : lenis.start();
  else document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));

function scrollToTarget(target) {
  if (lenis) lenis.scrollTo(target, { offset: -100, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

document.addEventListener("click", (e) => {
  const sel = e.target.closest("[data-select]");
  if (sel) return openRequest(PLANS.find((p) => p.id === sel.dataset.select));

  const det = e.target.closest("[data-details]");
  if (det) return openDetails(PLANS.find((p) => p.id === det.dataset.details));

  const close = e.target.closest("[data-close]");
  if (close) return close.closest("dialog").close();

  const wa = e.target.closest(".js-wa");
  if (wa) {
    e.preventDefault();
    return void window.open(waUrl(wa.dataset.msg), "_blank", "noopener,noreferrer");
  }

  const link = e.target.closest('a[href^="#"]');
  if (link && link.getAttribute("href").length > 1) {
    const target = $(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (menu.classList.contains("is-open")) setMenu(false);
    scrollToTarget(target);
  }
});

$("#detail-select").addEventListener("click", () => openRequest(currentPlan));

/* ---------- Pointer effects ---------- */
function setupPointerEffects() {
  if (!finePointer) return;

  $$("[data-spot]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  $$(".btn").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--bx", e.clientX - r.left + "px");
      el.style.setProperty("--by", e.clientY - r.top + "px");
    });
  });

  $$(".plan-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
}

/* ---------- Word split ---------- */
function splitWords(el) {
  const out = document.createDocumentFragment();
  const walk = (node, parent) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === 3) {
        child.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) return void parent.appendChild(document.createTextNode(" "));
          const w = document.createElement("span");
          const i = document.createElement("span");
          w.className = "w";
          i.className = "wi";
          i.textContent = tok;
          w.appendChild(i);
          parent.appendChild(w);
        });
      } else if (child.nodeType === 1) {
        const clone = child.cloneNode(false);
        parent.appendChild(clone);
        walk(child, clone);
      }
    });
  };
  el.setAttribute("aria-label", el.textContent.trim());
  walk(el, out);
  el.textContent = "";
  el.appendChild(out);
}

/* ---------- Motion ---------- */
function initMotion() {
  gsap.registerPlugin(ScrollTrigger);

  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* progress + nav state */
  const bar = $(".progress i");
  const nav = $(".nav");
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      bar.style.transform = `scaleX(${self.progress})`;
      nav.classList.toggle("is-scrolled", self.scroll() > 24);
    },
  });

  ["topo", "como-funciona", "sla", "planos", "contato"].forEach((id) => {
    const link = $(`[data-nav="${id}"]`);
    ScrollTrigger.create({
      trigger: "#" + id,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => link.classList.toggle("is-active", self.isActive),
    });
  });

  /* hero intro */
  const heroWords = $$('[data-split="hero"] .wi');
  const intro = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
  gsap.set(heroWords, { y: 0, yPercent: 112 });
  intro
    .to(heroWords, { yPercent: 0, duration: 1.3, stagger: 0.09 })
    .to("[data-hero-in]", { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, "-=0.9")
    .to("[data-hero-card]", { opacity: 1, y: 0, scale: 1, duration: 1.5 }, "-=1.2");

  /* hero depth */
  gsap.to("[data-hero-card]", {
    yPercent: -7,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".orb-1", { y: 160, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".orb-2", { y: -120, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  if (finePointer) {
    const o1x = gsap.quickTo(".orb-1", "x", { duration: 1.4, ease: "power3.out" });
    const o2x = gsap.quickTo(".orb-2", "x", { duration: 1.8, ease: "power3.out" });
    $(".hero").addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      o1x(nx * -90);
      o2x(nx * 70);
    });
  }

  /* split headings on scroll */
  $$("[data-split]:not([data-split='hero'])").forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => gsap.to($$(".wi", el), { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.07 }),
    });
  });
  gsap.set($$("[data-split]:not([data-split='hero']) .wi"), { y: 0, yPercent: 112 });

  /* generic reveal */
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 }),
  });

  /* marquee reacts to scroll velocity */
  const track = $("#marquee-track");
  const loop = gsap.to(track, { xPercent: -25, duration: 28, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = self.getVelocity();
      if (Math.abs(v) < 40) return;
      const dir = v > 0 ? 1 : -1;
      gsap.to(loop, {
        timeScale: dir * (1 + Math.min(Math.abs(v) / 220, 6)),
        duration: 0.25,
        overwrite: true,
        onComplete: () => gsap.to(loop, { timeScale: dir, duration: 1.4, ease: "power2.out" }),
      });
    },
  });

  const marqueeEl = $(".marquee");
  const holdLoop = (hold) => gsap.to(loop, { timeScale: hold ? 0 : 1, duration: 0.6, overwrite: true });
  marqueeEl.addEventListener("pointerenter", () => holdLoop(true));
  marqueeEl.addEventListener("pointerleave", () => holdLoop(false));

  /* how it works */
  gsap.fromTo(
    ".how-rail-fill",
    { scaleY: 0 },
    { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#how-steps", start: "top 62%", end: "bottom 62%", scrub: true } }
  );
  $$("[data-step]").forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 62%",
      end: "bottom 62%",
      onToggle: (self) => step.classList.toggle("is-active", self.isActive),
    });
  });

  /* sla */
  ScrollTrigger.create({
    trigger: ".sla-grid",
    start: "top 80%",
    once: true,
    onEnter: () =>
      $$("[data-sla-count]").forEach((el) => {
        const end = +el.dataset.slaCount;
        const s = { v: 0 };
        gsap.to(s, { v: end, duration: 1.4, ease: "power3.out", delay: 0.25, onUpdate: () => (el.textContent = Math.round(s.v)) });
      }),
  });

  /* plans */
  ScrollTrigger.create({
    trigger: "#plans",
    start: "top 82%",
    once: true,
    onEnter: () => {
      gsap.to(".plan", { opacity: 1, y: 0, duration: 1.3, ease: "expo.out", stagger: 0.14 });
      gsap.from(".plan .features li", { opacity: 0, x: -16, duration: 0.8, ease: "power3.out", stagger: 0.035, delay: 0.35 });
      $$("[data-count]").forEach((el) => {
        const end = +el.dataset.count;
        const s = { v: 0 };
        gsap.to(s, { v: end, duration: 1.6, ease: "power3.out", delay: 0.2, onUpdate: () => (el.textContent = Math.round(s.v)) });
      });
    },
  });
  gsap.set(".plan", { opacity: 0, y: 90 });

  if (finePointer) {
    $$(".plan-card").forEach((card) => {
      gsap.set(card, { transformPerspective: 1100 });
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" });
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 6);
        rx((0.5 - (e.clientY - r.top) / r.height) * 5);
      });
      card.addEventListener("pointerleave", () => {
        rx(0);
        ry(0);
      });
    });

    $$("[data-magnetic]").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 1, ease: "elastic.out(1, 0.45)" });
      const my = gsap.quickTo(el, "y", { duration: 1, ease: "elastic.out(1, 0.45)" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.22);
        my((e.clientY - (r.top + r.height / 2)) * 0.32);
      });
      el.addEventListener("pointerleave", () => {
        mx(0);
        my(0);
      });
    });
  }

  /* cta curtain */
  gsap.fromTo(
    "#cta",
    { scale: 0.9, y: 60 },
    { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: "#cta", start: "top 102%", end: "top 55%", scrub: true } }
  );

  /* floating whatsapp */
  const fab = $("#fab");
  ScrollTrigger.create({ start: 320, end: "max", onToggle: (self) => fab.classList.toggle("is-in", self.isActive) });

  const refresh = () => ScrollTrigger.refresh();
  document.fonts && document.fonts.ready.then(refresh);
  addEventListener("load", refresh);
}

/* ---------- Boot ---------- */
hydrateIcons();
renderPlans();
renderLogos();
renderCalcRows();
setQty(qty);
setupPointerEffects();

if (root.classList.contains("motion")) {
  if (window.gsap && window.ScrollTrigger && window.Lenis) {
    $$("[data-split]").forEach(splitWords);
    try {
      initMotion();
    } catch (err) {
      console.error(err);
      root.classList.remove("motion");
    }
  } else {
    root.classList.remove("motion");
  }
}
