(() => {
  const WHATSAPP = "22890842886";

  // Illustrations (rose & or)
  const G = `<defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#b8892f"/><stop offset=".5" stop-color="#f3d68c"/><stop offset="1" stop-color="#b8892f"/></linearGradient></defs>`;
  const icons = {
    mixeur: `<svg viewBox="0 0 100 100">${G}<path d="M30 14h40l-6 46H36z" fill="#fbe3ec" stroke="#b3456e" stroke-width="3"/><path d="M38 30h24" stroke="#b3456e" stroke-width="2" opacity=".5"/><rect x="28" y="60" width="44" height="28" rx="8" fill="#b3456e"/><circle cx="50" cy="74" r="6" fill="url(#gd)"/><rect x="34" y="8" width="32" height="8" rx="3" fill="url(#gd)"/></svg>`,
    ventilateur: `<svg viewBox="0 0 100 100">${G}<circle cx="50" cy="40" r="30" fill="#fbe3ec" stroke="#b3456e" stroke-width="3"/><g fill="#b3456e" opacity=".85"><ellipse cx="50" cy="26" rx="7" ry="13"/><ellipse cx="62" cy="47" rx="7" ry="13" transform="rotate(120 62 47)"/><ellipse cx="38" cy="47" rx="7" ry="13" transform="rotate(-120 38 47)"/></g><circle cx="50" cy="40" r="5" fill="url(#gd)"/><rect x="47" y="70" width="6" height="16" fill="#b3456e"/><rect x="32" y="84" width="36" height="7" rx="3.5" fill="url(#gd)"/></svg>`,
    fer: `<svg viewBox="0 0 100 100">${G}<path d="M14 72c0-18 14-34 40-34h28v34z" fill="#fbe3ec" stroke="#b3456e" stroke-width="3"/><path d="M40 38c4-14 14-18 26-18h16v18" fill="none" stroke="#b3456e" stroke-width="5" stroke-linecap="round"/><rect x="12" y="72" width="72" height="8" rx="3" fill="url(#gd)"/><circle cx="58" cy="56" r="5" fill="#b3456e"/></svg>`,
    bouilloire: `<svg viewBox="0 0 100 100">${G}<path d="M28 34h44l6 50H22z" fill="#fbe3ec" stroke="#b3456e" stroke-width="3"/><path d="M78 44c10 0 10 26 0 28" fill="none" stroke="#b3456e" stroke-width="5"/><path d="M28 40l-12-8" stroke="#b3456e" stroke-width="5" stroke-linecap="round"/><rect x="36" y="24" width="28" height="10" rx="4" fill="url(#gd)"/><rect x="20" y="84" width="60" height="6" rx="3" fill="#b3456e"/></svg>`,
    parfumF: `<svg viewBox="0 0 100 100">${G}<rect x="42" y="8" width="16" height="14" rx="3" fill="url(#gd)"/><rect x="46" y="22" width="8" height="8" fill="url(#gd)"/><path d="M50 30c22 0 30 16 30 30s-12 30-30 30-30-16-30-30 8-30 30-30z" fill="#f4b7cc" stroke="url(#gd)" stroke-width="3"/><path d="M32 52q4-10 14-12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/></svg>`,
    parfumH: `<svg viewBox="0 0 100 100">${G}<rect x="38" y="6" width="24" height="16" rx="2" fill="#2b1a22"/><rect x="45" y="22" width="10" height="8" fill="url(#gd)"/><rect x="22" y="30" width="56" height="62" rx="6" fill="#5a2a3e" stroke="url(#gd)" stroke-width="3"/><rect x="32" y="52" width="36" height="16" fill="url(#gd)"/><path d="M30 38v40" stroke="#fff" stroke-width="3" opacity=".3"/></svg>`,
    vase: `<svg viewBox="0 0 100 100">${G}<path d="M38 10h24v10c12 8 18 22 18 38 0 18-12 32-30 32S20 76 20 58c0-16 6-30 18-38z" fill="#fbe3ec" stroke="#b3456e" stroke-width="3"/><rect x="36" y="8" width="28" height="6" rx="3" fill="url(#gd)"/><path d="M24 56h52" stroke="url(#gd)" stroke-width="4"/></svg>`,
    bougie: `<svg viewBox="0 0 100 100">${G}<path d="M50 8c6 8 8 14 0 22-8-8-6-14 0-22z" fill="url(#gd)"/><rect x="48" y="28" width="4" height="10" fill="#2b1a22"/><rect x="26" y="38" width="48" height="52" rx="6" fill="#f4b7cc" stroke="url(#gd)" stroke-width="3"/><rect x="26" y="56" width="48" height="12" fill="url(#gd)" opacity=".8"/></svg>`,
    coussin: `<svg viewBox="0 0 100 100">${G}<path d="M16 22q34 8 68 0q-8 28 0 56q-34-8-68 0q8-28 0-56z" fill="#f4b7cc" stroke="#b3456e" stroke-width="3"/><path d="M28 36q22 4 44 0M28 64q22-4 44 0" stroke="url(#gd)" stroke-width="3" fill="none"/><circle cx="50" cy="50" r="5" fill="url(#gd)"/></svg>`,
    miroir: `<svg viewBox="0 0 100 100">${G}<circle cx="50" cy="50" r="38" fill="url(#gd)"/><circle cx="50" cy="50" r="31" fill="#fbe3ec"/><path d="M34 40q6-10 16-12" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="url(#gd)"><circle cx="50" cy="6" r="4"/><circle cx="50" cy="94" r="4"/><circle cx="6" cy="50" r="4"/><circle cx="94" cy="50" r="4"/></g></svg>`,
    plateau: `<svg viewBox="0 0 100 100">${G}<ellipse cx="50" cy="62" rx="40" ry="16" fill="url(#gd)"/><ellipse cx="50" cy="58" rx="36" ry="12" fill="#fbe3ec"/><rect x="34" y="34" width="10" height="22" rx="2" fill="#b3456e"/><rect x="50" y="28" width="14" height="28" rx="7" fill="#f4b7cc" stroke="#b3456e" stroke-width="2"/></svg>`,
    diffuseur: `<svg viewBox="0 0 100 100">${G}<path d="M40 30 32 8M50 30V4M60 30l8-22" stroke="#2b1a22" stroke-width="3" stroke-linecap="round"/><path d="M34 34h32l6 54H28z" fill="#f4b7cc" stroke="url(#gd)" stroke-width="3"/><rect x="38" y="28" width="24" height="8" rx="2" fill="url(#gd)"/></svg>`,
  };

  const PRODUCTS = [
    { id: "mix1", cat: "electromenager", tag: "Électroménager", name: "Mixeur Blender 1,5 L", desc: "Puissant, 3 vitesses + fonction pulse. Jus, smoothies et sauces en un instant.", price: 15000, icon: "mixeur", badge: "Populaire" },
    { id: "mix2", cat: "electromenager", tag: "Électroménager", name: "Mixeur plongeant", desc: "Compact et léger, idéal pour soupes, purées et sauces maison.", price: 9500, icon: "mixeur" },
    { id: "ven1", cat: "electromenager", tag: "Électroménager", name: "Ventilateur sur pied", desc: "Oscillant, hauteur réglable, 3 vitesses. Fraîcheur garantie.", price: 22000, icon: "ventilateur", badge: "Top vente" },
    { id: "ven2", cat: "electromenager", tag: "Électroménager", name: "Ventilateur de table", desc: "Silencieux, parfait pour la chambre ou le bureau.", price: 12500, icon: "ventilateur" },
    { id: "fer1", cat: "electromenager", tag: "Électroménager", name: "Fer à repasser vapeur", desc: "Semelle anti-adhésive, jet de vapeur puissant, anti-goutte.", price: 11000, icon: "fer" },
    { id: "bou1", cat: "electromenager", tag: "Électroménager", name: "Bouilloire électrique 1,8 L", desc: "Inox, ébullition rapide, arrêt automatique.", price: 8500, icon: "bouilloire" },
    { id: "pf1", cat: "parfum-femme", tag: "Parfum femme", name: "Rose Éclat — 100 ml", desc: "Floral et lumineux : rose, pivoine et musc blanc.", price: 18000, icon: "parfumF", badge: "Coup de cœur" },
    { id: "pf2", cat: "parfum-femme", tag: "Parfum femme", name: "Vanille Dorée — 100 ml", desc: "Gourmand et envoûtant : vanille, ambre et fleur d'oranger.", price: 16500, icon: "parfumF" },
    { id: "pf3", cat: "parfum-femme", tag: "Parfum femme", name: "Coffret Douceur", desc: "Parfum 50 ml + lait corporel parfumé. Idéal à offrir.", price: 24000, icon: "parfumF" },
    { id: "ph1", cat: "parfum-homme", tag: "Parfum homme", name: "Oud Intense — 100 ml", desc: "Boisé et oriental : oud, cuir et épices.", price: 20000, icon: "parfumH", badge: "Nouveau" },
    { id: "ph2", cat: "parfum-homme", tag: "Parfum homme", name: "Sport Fresh — 100 ml", desc: "Frais et dynamique : agrumes, menthe et cèdre.", price: 15000, icon: "parfumH" },
    { id: "ph3", cat: "parfum-homme", tag: "Parfum homme", name: "Noir Élégant — 100 ml", desc: "Chic et magnétique : poivre noir, vétiver et ambre.", price: 17500, icon: "parfumH" },
    { id: "ma1", cat: "maison", tag: "Maison", name: "Vase décoratif doré", desc: "Céramique rose poudré et liseré doré, pour fleurs ou déco.", price: 7500, icon: "vase" },
    { id: "ma2", cat: "maison", tag: "Maison", name: "Bougie parfumée", desc: "Senteur rose & jasmin, environ 40 h de combustion.", price: 5000, icon: "bougie" },
    { id: "ma3", cat: "maison", tag: "Maison", name: "Housse de coussin velours", desc: "Velours doux 45×45 cm, finitions soignées.", price: 4500, icon: "coussin" },
    { id: "ma4", cat: "maison", tag: "Maison", name: "Miroir soleil mural", desc: "Cadre doré façon soleil, Ø 60 cm. Effet chic assuré.", price: 19000, icon: "miroir" },
    { id: "ma5", cat: "maison", tag: "Maison", name: "Plateau décoratif", desc: "Plateau miroir doré pour parfums, bougies et bijoux.", price: 8000, icon: "plateau" },
    { id: "ma6", cat: "maison", tag: "Maison", name: "Diffuseur à bâtonnets", desc: "Parfume votre intérieur en continu pendant des semaines.", price: 6500, icon: "diffuseur" },
  ];

  const fmt = (n) => n.toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
  const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  const $ = (s) => document.querySelector(s);

  // General WhatsApp links
  document.querySelectorAll("[data-wa-general]").forEach((a) => {
    a.href = waLink("Bonjour SHADYLIS 👋, je souhaite avoir des informations sur vos produits.");
  });
  $("#year").textContent = new Date().getFullYear();

  // Products
  const grid = $("#products");
  function render(filter = "all") {
    const list = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 40}ms">
        <div class="card-media">
          <span class="card-tag">${p.tag}</span>
          ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}
          ${icons[p.icon]}
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="price">${fmt(p.price)}</div>
          <div class="card-actions">
            <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(
              `Bonjour SHADYLIS 👋\nJe souhaite commander :\n• ${p.name} — ${fmt(p.price)}\n\nLivraison à Lomé, quartier : `
            )}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><use href="#wa-icon"/></svg>
              <span>Commander</span>
            </a>
            <button class="btn btn-add" data-add="${p.id}" aria-label="Ajouter ${p.name} au panier">+</button>
          </div>
        </div>
      </article>`).join("");
  }
  render();

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
    render(b.dataset.filter);
  });

  // Cart
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("shadylis-cart")) || {}; } catch {}
  const save = () => localStorage.setItem("shadylis-cart", JSON.stringify(cart));
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  function updateCart() {
    const ids = Object.keys(cart).filter(byId);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    const total = ids.reduce((s, id) => s + cart[id] * byId(id).price, 0);
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = fmt(total);
    $("#cartItems").innerHTML = ids.length
      ? ids.map((id) => {
          const p = byId(id);
          return `<div class="line">
            <div class="line-ico">${icons[p.icon]}</div>
            <div class="line-info"><strong>${p.name}</strong><span>${fmt(p.price)}</span></div>
            <div class="qty">
              <button data-dec="${id}" aria-label="Retirer un">−</button>
              <span>${cart[id]}</span>
              <button data-inc="${id}" aria-label="Ajouter un">+</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="empty">Votre panier est vide.<br/>Ajoutez des articles avec le bouton « + ».</div>`;
    $("#checkout").disabled = !ids.length;
    $("#checkout").style.opacity = ids.length ? 1 : 0.5;
    save();
  }

  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2000);
  };

  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    cart[b.dataset.add] = (cart[b.dataset.add] || 0) + 1;
    updateCart();
    const c = $("#cartCount");
    c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    toast(`« ${byId(b.dataset.add).name} » ajouté au panier`);
  });

  $("#cartItems").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.dataset.inc]++;
    if (dec) { const id = dec.dataset.dec; if (--cart[id] <= 0) delete cart[id]; }
    if (inc || dec) updateCart();
  });

  const drawer = $("#drawer"), overlay = $("#overlay");
  const open = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; };
  const close = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; };
  $("#cartOpen").addEventListener("click", open);
  $("#cartClose").addEventListener("click", close);
  overlay.addEventListener("click", close);
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());

  $("#checkout").addEventListener("click", () => {
    const ids = Object.keys(cart).filter(byId);
    if (!ids.length) return;
    const name = $("#custName").value.trim();
    const area = $("#custArea").value.trim();
    const lines = ids.map((id) => `• ${cart[id]} × ${byId(id).name} — ${fmt(cart[id] * byId(id).price)}`);
    const total = ids.reduce((s, id) => s + cart[id] * byId(id).price, 0);
    const msg = [
      "Bonjour SHADYLIS 👋",
      "Je souhaite passer la commande suivante :",
      "",
      ...lines,
      "",
      `Total articles : ${fmt(total)}`,
      "",
      `Nom : ${name || "—"}`,
      `Livraison à Lomé, quartier : ${area || "—"}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  });

  updateCart();
})();
