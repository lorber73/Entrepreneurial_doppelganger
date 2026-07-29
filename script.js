import { onStartInterviewClicked } from "./javascript/shared/shared.js";

/* ---- i18n ---- */
const I18N = {
  fr: {
    "nav.concept": "Concept", "nav.how": "Déroulement", "nav.security": "Sécurité", "nav.project": "Projet",
    "cta.start": "Démarrer l'interview maintenant", "cta.learn": "En savoir plus",
    "hero.eyebrow": "Succession d'entreprise assistée par IA",
    "hero.title": "Le savoir-faire d'une vie — <em>préservé pour la relève.</em>",
    "hero.lead": "Le Jumeau de l'entrepreneur est un jumeau numérique de la personnalité entrepreneuriale. Au fil de l'entretien, il capte ce qu'aucun document ne contient.",
    "stat.kmu": "PME face à la succession (5 ans)", "stat.fail": "des successions risquent d'échouer", "stat.local": "local & sans connexion réseau",
    "concept.eyebrow": "Le défi", "concept.title": "Quand le savoir part avec la personne, la succession échoue.",
    "concept.lead": "De nombreuses PME sont bien positionnées, mais pas aptes à la succession. La situation devient critique lorsque le savoir clé de l'entreprise reste indissociable de la personne de l'entrepreneur.",
    "concept.c1.t": "Savoir expérientiel implicite", "concept.c1.p": "Attitudes, principes directeurs et convictions entrepreneuriales — un savoir que les documents classiques ne capturent jamais entièrement.",
    "concept.c2.t": "Un transfert sous pression", "concept.c2.p": "La phase de transmission est serrée. Si le savoir-faire ne passe pas à temps, c'est la pérennité de l'entreprise qui est menacée.",
    "concept.c3.t": "La vague des baby-boomers", "concept.c3.p": "Dans les cinq prochaines années, environ un sixième des PME suisses fera face à un changement de propriétaire et de direction.",
    "quote.text": "«Les systèmes d'IA et la gestion des connaissances ne sont certainement pas une panacée capable de résoudre des processus de transmission complexes d'un simple clic. Bien conçus, ils ouvrent toutefois des opportunités substantielles.»",
    "quote.role": "Professeur en conception de systèmes numériques, FHNW — Die Volkswirtschaft, 18 juin 2026",
    "how.eyebrow": "Comment ça marche", "how.title": "Un entretien qui préserve votre ADN entrepreneurial.",
    "how.lead": "Un agent IA interactif mène, en langage naturel, des entretiens semi-structurés de plusieurs heures — et en modélise un profil de personnalité complet.",
    "how.s1.t": "L'entretien en dialogue", "how.s1.p": "Comme dans une conversation naturelle, l'agent IA mène un entretien semi-structuré de plusieurs heures avec l'entrepreneur sortant.",
    "how.s2.t": "Comprendre les sources de savoir", "how.s2.p": "Les grands modèles de langage traitent non seulement des tableaux structurés, mais aussi des e-mails, des contrats et des documentations de processus.",
    "how.s3.t": "Modéliser le profil de personnalité", "how.s3.p": "Des réponses naît le jumeau numérique : un système d'IA agentique qui documente le savoir implicite et le rend exploitable.",
    "how.s4.t": "Accompagner la relève", "how.s4.p": "Les repreneurs bénéficient d'un soutien concret pour les décisions opérationnelles et stratégiques.",
    "ctaband.title": "Prêt à préserver votre savoir ?", "ctaband.p": "Démarrez l'entretien avec le Jumeau de l'entrepreneur — votre profil est créé en quelques minutes.",
    "sec.eyebrow": "Protection & sécurité des données", "sec.title": "Votre savoir reste chez vous.",
    "sec.lead": "Plutôt que de recourir à des plateformes cloud externes, le Jumeau de l'entrepreneur adopte une approche plus radicale.",
    "sec.l1.t": "Modèle de langage local", "sec.l1.p": "Le jumeau numérique fonctionne directement sur du matériel d'entreprise protégé.",
    "sec.l2.t": "Aucune connexion réseau externe", "sec.l2.p": "Après l'entraînement, le système fonctionne sans aucune liaison vers l'extérieur.",
    "sec.l3.t": "Adapté aux PME", "sec.l3.p": "L'architecture de sécurité est taillée pour les besoins réels des petites et moyennes entreprises.",
    "sec.box.t": "Souveraineté by Design", "sec.box.p": "Un principe Zero Trust poussé à son terme : vos données ne quittent jamais l'entreprise.",
    "proj.eyebrow": "Le projet", "proj.title": "Au début d'un voyage passionnant.",
    "proj.lead": "L'étude de faisabilité en cours examine trois volets. Si les résultats confirment les hypothèses, suivra le développement d'une solution logicielle complète — soutenue par Innosuisse, l'agence fédérale pour l'encouragement de l'innovation.",
    "proj.c1.t": "Comparaison de performance", "proj.c1.p": "L'IA comparée aux outils classiques d'analyse de données et de reporting sur des questions concrètes liées à la marche des affaires.",
    "proj.c2.t": "Entretien & profil", "proj.c2.p": "L'agent IA mène des entretiens semi-structurés et en modélise un profil de personnalité de l'entrepreneur.",
    "proj.c3.t": "Architecture de sécurité", "proj.c3.p": "Vérifier si l'architecture locale et cloisonnée répond pleinement aux exigences des PME.",
    "footer.cite": "D'après : «L'IA peut-elle soutenir la succession d'entreprise ?», Die Volkswirtschaft, 18 juin 2026 — Andreas Lorenz, FHNW.",
    "form.title": "Démarrer l'interview", "form.sub": "Laissez-nous vos coordonnées — nous préparons votre accès à l'entretien.",
    "form.first": "Prénom", "form.last": "Nom", "form.email": "Adresse e-mail", "form.web": "Site web de l'entreprise", "form.submit": "Démarrer l'interview",
    "form.note": "Vos données sont traitées de manière confidentielle et utilisées uniquement pour la mise en place de l'entretien.",
    "form.ok.t": "Merci !", "form.ok.p": "Vos informations ont bien été reçues. Vous recevrez sous peu un e-mail avec l'accès à votre entretien.", "form.ok.close": "Fermer"
  }
};
const DE_TITLE = "Unternehmerzwilling — Wissen sichern für die Unternehmensnachfolge";
const FR_TITLE = "Jumeau de l'entrepreneur — préserver le savoir pour la succession";
const origDE = {};
function cacheDE() { document.querySelectorAll('[data-i18n]').forEach(el => { origDE[el.getAttribute('data-i18n')] = el.innerHTML; }); }
function setLang(lang) {
  const r = document.documentElement; r.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (lang === 'fr') { if (I18N.fr[k] !== undefined) el.innerHTML = I18N.fr[k]; }
    else { if (origDE[k] !== undefined) el.innerHTML = origDE[k]; }
  });
  document.title = lang === 'fr' ? FR_TITLE : DE_TITLE;
  document.querySelectorAll('.langtog button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'));
}
cacheDE();
document.querySelectorAll('.langtog button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---- theme toggle ---- */
(function () {
  const t = document.querySelector('[data-theme-toggle]'), r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'; r.setAttribute('data-theme', d);
  function icon() {
    t.innerHTML = d === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  icon(); t.addEventListener('click', () => { d = d === 'dark' ? 'light' : 'dark'; r.setAttribute('data-theme', d); icon(); });
})();

/* ---- modal ---- */
const modal = document.getElementById('formModal');
const formView = document.getElementById('formView'), successView = document.getElementById('successView');
function closeForm() { modal.classList.remove('open'); document.body.style.overflow = ''; }
document.querySelectorAll('[data-open-form]').forEach(b => b.addEventListener('click', onStartInterviewClicked));
document.querySelectorAll('[data-close-form]').forEach(b => b.addEventListener('click', closeForm));
modal.addEventListener('click', e => { if (e.target === modal) closeForm(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeForm(); });

document.getElementById("interviewForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = {
    firstname: form.firstname.value,
    lastname: form.lastname.value,
    email: form.email.value,
    website: form.website.value,
    password: form.password.value,
  };

  try {
    const response = await fetch("https://unternehmer-zwilling.smartfactorylab.ch/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    formView.style.display = "none";
    successView.classList.add("show");
  } catch (err) {
    console.error(err);
    alert("There was a problem submitting the form.");
  }
});

/* ---- scroll reveal ---- */
const io = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }) }, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
(function () {
  if (window === window.top) return;

  const allowedParentOrigins = ["https://www.perplexity.ai", "https://perplexity.ai", "https://testing.perplexity.ai", "https://staging.perplexity.ai", "https://*.preview.i.perplexity.ai", "http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"];
  const MAX_FONT_BYTES = 500 * 1024;
  const MAX_TOTAL_FONT_BYTES = 2 * 1024 * 1024;
  let scrollForwarding = false;
  let scrollRaf = 0;
  let trustedTopOrigin = null;

  // Allow entries like "https://*.preview.i.perplexity.ai" — the wildcard
  // matches a single DNS label (no dots), so "https://*.foo" cannot stretch
  // across multiple labels.
  function matchesAllowedOrigin(origin) {
    if (!origin) return false;
    for (const entry of allowedParentOrigins) {
      if (!entry.includes("*")) {
        if (entry === origin) return true;
        continue;
      }
      const pattern = new RegExp(
        "^" +
        entry.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^.]+") +
        "$",
      );
      if (pattern.test(origin)) return true;
    }
    return false;
  }

  // Trust decision: when the sender is same-origin-visible (event.origin is a
  // real origin like https://www.perplexity.ai) we trust event.origin directly.
  // When event.origin is "null" (opaque broker srcdoc), we fall back to the
  // broker's stamped `parentOrigin` to identify the top window. The fallback
  // is claim-only — we rely on the browser's native `targetOrigin` enforcement
  // on the response path (see postToTrustedTop) to ensure replies can't be
  // delivered to anyone but the actual top window of that claimed origin.
  function getTrustedParentOrigin(event) {
    const forwardedParentOrigin =
      typeof event.data.parentOrigin === "string" ? event.data.parentOrigin : null;
    const parentOrigin = event.origin === "null" ? forwardedParentOrigin : event.origin;
    return matchesAllowedOrigin(parentOrigin) ? parentOrigin : null;
  }

  // All responses go to window.top with targetOrigin = the allowlisted origin.
  // An attacker that iframes us inside their own null-origin broker can claim
  // any parentOrigin they like, but the browser will drop the reply whenever
  // the real top's origin doesn't match — so the screenshot never leaves.
  function postToTrustedTop(message) {
    if (!trustedTopOrigin) return;
    try {
      window.top.postMessage(message, trustedTopOrigin);
    } catch (_error) { }
  }

  function inlineAll(original, clone) {
    if (original.nodeType !== 1 || clone.nodeType !== 1) return;

    try {
      const computedStyle = getComputedStyle(original);
      // cssText on a computed style is the serialized declaration in modern
      // Chromium/Safari — a single read beats enumerating ~400 longhand
      // properties. Firefox returns "" here, so we fall back on empty.
      const serialized = computedStyle.cssText;
      if (serialized) {
        clone.style.cssText = serialized;
      } else {
        const parts = new Array(computedStyle.length);
        for (let index = 0; index < computedStyle.length; index += 1) {
          const property = computedStyle[index];
          parts[index] = `${property}:${computedStyle.getPropertyValue(property)};`;
        }
        clone.style.cssText = parts.join("");
      }
    } catch (_error) { }

    const originalChildren = original.children;
    const clonedChildren = clone.children;
    for (
      let index = 0;
      index < originalChildren.length && index < clonedChildren.length;
      index += 1
    ) {
      inlineAll(originalChildren[index], clonedChildren[index]);
    }
  }

  function extractFontUrl(srcValue) {
    const matches = [
      ...srcValue.matchAll(
        /url\(["']?([^"')]+)["']?\)(?:\s*format\(["']?([^"')]+)["']?\))?/gi,
      ),
    ];
    if (matches.length === 0) return null;
    const woff2 = matches.find((m) => m[2] && m[2].toLowerCase().includes("woff2"));
    if (woff2) return woff2[1];
    const woff = matches.find((m) => m[2] && m[2].toLowerCase().includes("woff"));
    if (woff) return woff[1];
    return matches[0][1];
  }

  // Cache resolved font URL -> data URI across captures. Fonts on a page
  // essentially never change, and a batch run emits multiple captures back to
  // back — without this we'd refetch + re-base64 every time.
  const fontDataUriCache = new Map();
  const SRC_DECLARATION_RE = /src\s*:\s*[^;}]+/i;

  async function fetchAsDataUri(url) {
    if (fontDataUriCache.has(url)) return fontDataUriCache.get(url);
    let dataUri = null;
    try {
      const response = await fetch(url, { mode: "cors", credentials: "omit" });
      if (response.ok) {
        const blob = await response.blob();
        if (blob.size <= MAX_FONT_BYTES) {
          dataUri = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () =>
              resolve(typeof reader.result === "string" ? reader.result : null);
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(blob);
          });
        }
      }
    } catch (_error) {
      dataUri = null;
    }
    fontDataUriCache.set(url, dataUri);
    return dataUri;
  }

  function collectFontFaceRuleTexts() {
    const rules = [];
    for (const sheet of document.styleSheets) {
      let cssRules;
      try {
        cssRules = sheet.cssRules;
      } catch (_error) {
        continue;
      }
      if (!cssRules) continue;
      for (const rule of cssRules) {
        const cssText = rule.cssText || "";
        if (cssText.startsWith("@font-face")) rules.push(cssText);
      }
    }
    return rules;
  }

  async function buildInlinedFontCss() {
    const ruleTexts = collectFontFaceRuleTexts();
    if (ruleTexts.length === 0) return null;

    const resolved = ruleTexts.map((cssText) => {
      if (!SRC_DECLARATION_RE.test(cssText)) return null;
      const srcMatch = cssText.match(/src\s*:\s*([^;}]+)[;}]/i);
      if (!srcMatch) return null;
      const url = extractFontUrl(srcMatch[1]);
      if (!url) return null;
      try {
        return { cssText, url: new URL(url, document.baseURI).href };
      } catch (_error) {
        return null;
      }
    });

    const dataUris = await Promise.all(
      resolved.map((entry) => (entry ? fetchAsDataUri(entry.url) : Promise.resolve(null))),
    );

    const inlined = [];
    let totalBytes = 0;
    for (let index = 0; index < resolved.length; index += 1) {
      const entry = resolved[index];
      const dataUri = dataUris[index];
      if (!entry || !dataUri) continue;
      const approxBytes = dataUri.length * 0.75;
      if (totalBytes + approxBytes > MAX_TOTAL_FONT_BYTES) break;
      totalBytes += approxBytes;
      inlined.push(entry.cssText.replace(SRC_DECLARATION_RE, `src: url("${dataUri}")`));
    }
    return inlined.length > 0 ? inlined.join("\n") : null;
  }

  function stripExternal(clone) {
    const images = clone.querySelectorAll("img");
    for (let index = 0; index < images.length; index += 1) {
      const src = images[index].getAttribute("src");
      if (src && !src.startsWith("data:")) images[index].removeAttribute("src");
    }

    const elements = clone.querySelectorAll("*");
    for (let index = 0; index < elements.length; index += 1) {
      const style = elements[index].style.cssText;
      if (style && style.includes("url(")) {
        elements[index].style.cssText = style.replace(
          /url\(["']?(?!data:)[^)"']*["']?\)/gi,
          "none",
        );
      }
    }
  }

  function emitScroll() {
    scrollRaf = 0;
    if (!scrollForwarding) return;
    postToTrustedTop({
      type: "INLINE_EDIT_SCROLL",
      scrollX: window.scrollX,
      scrollY: window.scrollY,
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollForwarding || scrollRaf) return;
      scrollRaf = requestAnimationFrame(emitScroll);
    },
    { passive: true, capture: true },
  );

  async function handleCaptureRequest(event) {
    const requestId = event.data.requestId;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const width = window.innerWidth;
    const height = window.innerHeight;

    function postResult(dataUrl) {
      postToTrustedTop({
        type: "INLINE_EDIT_SCREENSHOT_RESULT",
        requestId,
        dataUrl,
        scrollX,
        scrollY,
      });
    }

    try {
      // Wait for any pending web fonts to resolve so both inline metrics and
      // the @font-face inlining below see the same loaded faces.
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch (_error) { }
      }

      const clone = document.documentElement.cloneNode(true);
      inlineAll(document.documentElement, clone);

      const removedNodes = clone.querySelectorAll("script,link[rel=\"stylesheet\"],style");
      for (let index = 0; index < removedNodes.length; index += 1) {
        removedNodes[index].remove();
      }

      stripExternal(clone);

      // Re-embed web fonts as data-URI @font-face rules so the SVG rasterizer
      // can resolve them — external font URLs aren't fetched during
      // foreignObject rendering, which would otherwise force a fallback face
      // and change text metrics.
      const inlinedFontCss = await buildInlinedFontCss();
      if (inlinedFontCss) {
        const styleEl = document.createElement("style");
        styleEl.textContent = inlinedFontCss;
        const head = clone.querySelector("head");
        if (head) head.appendChild(styleEl);
        else clone.insertBefore(styleEl, clone.firstChild);
      }

      const html = new XMLSerializer().serializeToString(clone);
      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
        '<foreignObject width="100%" height="100%">' +
        `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;overflow:hidden">` +
        `<div style="position:relative;left:-${scrollX}px;top:-${scrollY}px">` +
        html +
        "</div></div></foreignObject></svg>";
      const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      const image = new Image();
      image.onload = function () {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(image, 0, 0);
        postResult(canvas.toDataURL("image/png"));
      };
      image.onerror = function () {
        postResult(null);
      };
      image.src = svgUrl;
    } catch (_error) {
      postResult(null);
    }
  }

  window.addEventListener("message", function (event) {
    if (!event.data) return;
    // Only accept messages from the direct parent frame. Blocks sibling /
    // unrelated-window postMessage senders that could otherwise reach us.
    if (event.source !== window.parent) return;

    const trustedParentOrigin = getTrustedParentOrigin(event);
    if (!trustedParentOrigin) return;
    trustedTopOrigin = trustedParentOrigin;

    if (event.data.type === "INLINE_EDIT_SCROLL_START") {
      scrollForwarding = true;
      emitScroll();
      return;
    }

    if (event.data.type === "INLINE_EDIT_SCROLL_STOP") {
      scrollForwarding = false;
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scrollRaf = 0;
      return;
    }

    if (event.data.type !== "INLINE_EDIT_CAPTURE_REQUEST") return;

    handleCaptureRequest(event);
  });
})();
