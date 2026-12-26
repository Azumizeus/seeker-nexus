(function () {
  "use strict";

  var I18N = {
    fr: {
      pageTitle: "DashWeb — Démo interactive avec données fictives",
      metaDesc: "Démo publique de DashWeb : comptes mail, modèles locaux et briefs fictifs. Aucune connexion à ton Mac, à Gmail ou à oMLX.",
      brandSub: "Démo interactive",
      demoBadge: "Démo · données fictives",
      btnOverview: "Vue d'ensemble",
      langLabel: "Langue",
      themeToLight: "Passer au thème clair",
      themeToDark: "Passer au thème sombre",
      eyebrow: "Démo publique · aucune installation",
      h1a: "Essaie DashWeb",
      h1b: "avec des données d'exemple.",
      lead: "Cette page reproduit l'interface de DashWeb : comptes mail, modèles locaux et briefs. Les boutons fonctionnent, mais toutes les informations sont fictives.",
      warning: "Démo publique : aucune connexion à ton Mac, à Gmail ou à oMLX. Les comptes, modèles, briefs et automatisations affichés sont inventés.",
      fakePill: "Données fictives",
      profilePlan: "Offre démo",
      demoNavLabel: "Navigation de la démo",
      navOverview: "Centre de contrôle",
      navAccounts: "Comptes",
      navModels: "Modèles locaux",
      navBriefs: "Briefs",
      navAutomations: "Automatisations",
      sideNote: "Aucune connexion réelle. Tout est simulé dans cette page.",
      refresh: "Actualiser",
      refreshing: "Actualisation…",
      backDashweb: "← Retour à la page DashWeb",
      backSite: "Seeker Nexus →",
      footContact: "Contact :",
      navOverviewPage: "Vue d'ensemble",
      navPrivacy: "Confidentialité",
      navTerms: "Conditions",
      navSite: "Seeker Nexus",
      viewOverviewTitle: "Centre de contrôle",
      viewOverviewSub: "Vue d'ensemble de la démo · données fictives",
      viewAccountsTitle: "Comptes mail",
      viewAccountsSub: "3 comptes fictifs, tous connectés.",
      viewModelsTitle: "Modèles locaux",
      viewModelsSub: "LM Studio et oMLX · chargement et déchargement simulés.",
      viewBriefsTitle: "Briefs",
      viewBriefsSub: "Synthèses fictives préparées par les automatisations.",
      viewAutomationsTitle: "Automatisations",
      viewAutomationsSub: "Exemples fictifs de planning et de derniers passages.",
      kpiAccounts: "Comptes",
      kpiAccountsSub: "{n} boîtes fictives",
      kpiConnected: "Connectés",
      kpiConnectedSub: "Gmail · statut fictif",
      kpiUnread: "Non-lus",
      kpiUnreadSub: "Toutes boîtes",
      kpiLoaded: "Modèles chargés",
      kpiLoadedSub: "{total} modèles · +{variants} variantes oMLX",
      accountsTitle: "Comptes mail",
      accountsSub: "Gmail · boîtes fictives",
      manageAccounts: "Gérer les comptes",
      connected: "Connecté",
      modelsTitle: "Modèles locaux",
      modelsSub: "LM Studio + oMLX",
      loadBtn: "Charger",
      unloadBtn: "Décharger",
      loadingBtn: "Chargement…",
      loadedBadge: "Chargé",
      unloadTitle: "Décharger ce modèle et ses variantes",
      variantMeta: "Variante de {name} · comptée avec le modèle de base",
      viewAllModels: "Voir tous les modèles ({n})",
      modelsHint: "Astuce démo : les variantes oMLX (:fast, :code, :max) sont comptées avec leur modèle de base. Le résumé ne les ajoute jamais en double.",
      briefsTitle: "Derniers briefs",
      briefsSub: "Briefs fictifs",
      viewAllBriefs: "Voir tous les briefs",
      statusDone: "Terminé",
      tipsTitle: "À essayer",
      tip1: "Charge Cèdre 27B : le compteur des modèles chargés augmente d'une seule unité.",
      tip2: "Les variantes :fast, :code et :max de Brume 30B ne comptent qu'une fois, avec le modèle de base.",
      tip3: "Décharge un modèle pour revenir à l'état initial de la démo.",
      accountsHint: "Démo : le bouton Vérifier simule un contrôle. Aucun compte Gmail réel n'est consulté.",
      checkBtn: "Vérifier",
      checkingBtn: "Vérification…",
      checkedNow: "à l'instant",
      checkedAgo: "il y a {n} min",
      unreadLabel: "Non-lus",
      lastCheckLabel: "Dernier contrôle",
      colAutomation: "Automatisation",
      colSchedule: "Planning",
      colLast: "Dernier passage",
      colStatus: "Statut",
      colNext: "Prochaine",
      statusOk: "Réussie",
      statusFailed: "Échec",
      statusWaiting: "En attente",
      autoHint: "Démo : ces lignes sont des exemples. Aucune automatisation réelle n'est pilotée depuis cette page.",
      gbUnit: "Go",
      words: {
        loaded: ["chargé", "chargés"],
        models: ["modèle", "modèles"],
        variants: ["variante", "variantes"],
        unread: ["non-lu", "non-lus"],
        connected: ["connecté", "connectés"]
      },
      tags: { studio: "Studio", clients: "Clients", finance: "Finance", veille: "Veille", ia: "IA" }
    },
    en: {
      pageTitle: "DashWeb — Interactive demo with fictional data",
      metaDesc: "Public DashWeb demo: fictional mail accounts, local models and briefs. No connection to your Mac, Gmail or oMLX.",
      brandSub: "Interactive demo",
      demoBadge: "Demo · fictional data",
      btnOverview: "Overview",
      langLabel: "Language",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      eyebrow: "Public demo · no install",
      h1a: "Try DashWeb",
      h1b: "with sample data.",
      lead: "This page recreates the DashWeb interface: mail accounts, local models and briefs. The buttons work, but all information is fictional.",
      warning: "Public demo: no connection to your Mac, Gmail or oMLX. The accounts, models, briefs and automations shown are made up.",
      fakePill: "Fictional data",
      profilePlan: "Demo plan",
      demoNavLabel: "Demo navigation",
      navOverview: "Control center",
      navAccounts: "Accounts",
      navModels: "Local models",
      navBriefs: "Briefs",
      navAutomations: "Automations",
      sideNote: "No real connection. Everything is simulated on this page.",
      refresh: "Refresh",
      refreshing: "Refreshing…",
      backDashweb: "← Back to the DashWeb page",
      backSite: "Seeker Nexus →",
      footContact: "Contact:",
      navOverviewPage: "Overview",
      navPrivacy: "Privacy",
      navTerms: "Terms",
      navSite: "Seeker Nexus",
      viewOverviewTitle: "Control center",
      viewOverviewSub: "Demo overview · fictional data",
      viewAccountsTitle: "Mail accounts",
      viewAccountsSub: "3 fictional accounts, all connected.",
      viewModelsTitle: "Local models",
      viewModelsSub: "LM Studio and oMLX · simulated loading and unloading.",
      viewBriefsTitle: "Briefs",
      viewBriefsSub: "Fictional summaries prepared by automations.",
      viewAutomationsTitle: "Automations",
      viewAutomationsSub: "Fictional examples of schedules and last runs.",
      kpiAccounts: "Accounts",
      kpiAccountsSub: "{n} fictional inboxes",
      kpiConnected: "Connected",
      kpiConnectedSub: "Gmail · fictional status",
      kpiUnread: "Unread",
      kpiUnreadSub: "All inboxes",
      kpiLoaded: "Loaded models",
      kpiLoadedSub: "{total} models · +{variants} oMLX variants",
      accountsTitle: "Mail accounts",
      accountsSub: "Gmail · fictional inboxes",
      manageAccounts: "Manage accounts",
      connected: "Connected",
      modelsTitle: "Local models",
      modelsSub: "LM Studio + oMLX",
      loadBtn: "Load",
      unloadBtn: "Unload",
      loadingBtn: "Loading…",
      loadedBadge: "Loaded",
      unloadTitle: "Unload this model and its variants",
      variantMeta: "Variant of {name} · counted with the base model",
      viewAllModels: "See all models ({n})",
      modelsHint: "Demo tip: oMLX variants (:fast, :code, :max) are counted with their base model. The summary never counts them twice.",
      briefsTitle: "Latest briefs",
      briefsSub: "Fictional briefs",
      viewAllBriefs: "See all briefs",
      statusDone: "Completed",
      tipsTitle: "Try it",
      tip1: "Load Cèdre 27B: the loaded-models counter goes up by one only.",
      tip2: "The :fast, :code and :max variants of Brume 30B count once, with the base model.",
      tip3: "Unload a model to return to the demo's initial state.",
      accountsHint: "Demo: the Check button simulates a check. No real Gmail account is accessed.",
      checkBtn: "Check",
      checkingBtn: "Checking…",
      checkedNow: "just now",
      checkedAgo: "{n} min ago",
      unreadLabel: "Unread",
      lastCheckLabel: "Last check",
      colAutomation: "Automation",
      colSchedule: "Schedule",
      colLast: "Last run",
      colStatus: "Status",
      colNext: "Next run",
      statusOk: "Succeeded",
      statusFailed: "Failed",
      statusWaiting: "Waiting",
      autoHint: "Demo: these rows are examples. No real automation is driven from this page.",
      gbUnit: "GB",
      words: {
        loaded: ["loaded", "loaded"],
        models: ["model", "models"],
        variants: ["variant", "variants"],
        unread: ["unread", "unread"],
        connected: ["connected", "connected"]
      },
      tags: { studio: "Studio", clients: "Clients", finance: "Finance", veille: "Watch", ia: "AI" }
    }
  };

  var root = document.documentElement;
  var lang = "fr";
  try {
    var savedLang = localStorage.getItem("snx-lang");
    if (savedLang === "en" || savedLang === "fr") lang = savedLang;
  } catch (e) {}

  var state = {
    view: "overview",
    refreshing: false,
    accounts: [
      { id: "nova", name: { fr: "Atelier Nova", en: "Atelier Nova" }, email: "bonjour@atelier-nova.example", unread: 3, lastMin: 3, checking: false, tags: ["studio", "clients"] },
      { id: "factures", name: { fr: "Facturation", en: "Billing" }, email: "factures@atelier-nova.example", unread: 1, lastMin: 7, checking: false, tags: ["finance"] },
      { id: "veille", name: { fr: "Veille & IA", en: "Watch & AI" }, email: "veille@atelier-nova.example", unread: 1, lastMin: 12, checking: false, tags: ["veille", "ia"] }
    ],
    models: [
      { id: "aurora-chat-14b", name: "Aurora Chat 14B", provider: "lmstudio", baseId: "aurora-chat-14b", isVariant: false, loaded: true, loading: false, quant: "Q4_K_M", sizeGo: 8.6, ctx: "32k" },
      { id: "forge-code-8b", name: "Forge Code 8B", provider: "lmstudio", baseId: "forge-code-8b", isVariant: false, loaded: true, loading: false, quant: "Q5_K_M", sizeGo: 5.4, ctx: "64k" },
      { id: "atelier-vision-7b", name: "Atelier Vision 7B", provider: "lmstudio", baseId: "atelier-vision-7b", isVariant: false, loaded: false, loading: false, quant: "Q4_K_M", sizeGo: 4.8, ctx: "32k" },
      { id: "plume-redaction-12b", name: "Plume Rédaction 12B", provider: "lmstudio", baseId: "plume-redaction-12b", isVariant: false, loaded: false, loading: false, quant: "Q4_K_M", sizeGo: 7.3, ctx: "32k" },
      { id: "sable-math-9b", name: "Sable Math 9B", provider: "lmstudio", baseId: "sable-math-9b", isVariant: false, loaded: false, loading: false, quant: "Q5_K_M", sizeGo: 6.1, ctx: "16k" },
      { id: "echo-mini-2b", name: "Écho Mini 2B", provider: "lmstudio", baseId: "echo-mini-2b", isVariant: false, loaded: false, loading: false, quant: "Q8_0", sizeGo: 2.1, ctx: "8k" },
      { id: "brume-30b", name: "Brume 30B", provider: "omlx", baseId: "brume-30b", isVariant: false, loaded: true, loading: false, quant: "MLX 4-bit", sizeGo: 18.4, ctx: "256k" },
      { id: "brume-30b:fast", name: "Brume 30B:fast", provider: "omlx", baseId: "brume-30b", isVariant: true, loaded: true, loading: false },
      { id: "brume-30b:code", name: "Brume 30B:code", provider: "omlx", baseId: "brume-30b", isVariant: true, loaded: true, loading: false },
      { id: "brume-30b:max", name: "Brume 30B:max", provider: "omlx", baseId: "brume-30b", isVariant: true, loaded: true, loading: false },
      { id: "cedre-27b", name: "Cèdre 27B", provider: "omlx", baseId: "cedre-27b", isVariant: false, loaded: false, loading: false, quant: "MLX 4-bit", sizeGo: 15.2, ctx: "128k" },
      { id: "lynx-9b", name: "Lynx 9B", provider: "omlx", baseId: "lynx-9b", isVariant: false, loaded: false, loading: false, quant: "MLX 4-bit", sizeGo: 5.7, ctx: "64k" }
    ],
    briefs: [
      { title: { fr: "Brief du matin", en: "Morning brief" }, meta: { fr: "Aujourd'hui · 07:30", en: "Today · 07:30" }, text: { fr: "3 mails importants, 2 réunions et 1 facture à régler avant midi.", en: "3 important emails, 2 meetings and 1 invoice to pay before noon." } },
      { title: { fr: "Veille IA", en: "AI watch" }, meta: { fr: "Aujourd'hui · 06:00", en: "Today · 06:00" }, text: { fr: "Deux nouveaux modèles ouverts repérés cette semaine. Un benchmark reste à vérifier.", en: "Two new open models spotted this week. One benchmark still needs a check." } },
      { title: { fr: "Revue Kanban", en: "Kanban review" }, meta: { fr: "Hier · 18:00", en: "Yesterday · 18:00" }, text: { fr: "4 cartes terminées, 2 en retard, aucune bloquée.", en: "4 cards done, 2 overdue, none blocked." } },
      { title: { fr: "Bilan du jour", en: "Daily recap" }, meta: { fr: "Hier · 20:00", en: "Yesterday · 20:00" }, text: { fr: "12 messages triés, 3 brouillons préparés. Aucun mail envoyé automatiquement.", en: "12 messages sorted, 3 drafts prepared. No email sent automatically." } }
    ],
    automations: [
      { name: { fr: "Brief du matin", en: "Morning brief" }, schedule: { fr: "Tous les jours · 07:30", en: "Every day · 07:30" }, last: { fr: "26/12 · 07:30", en: "26/12 · 07:30" }, status: "ok", next: { fr: "27/12 · 07:30", en: "27/12 · 07:30" } },
      { name: { fr: "Veille IA", en: "AI watch" }, schedule: { fr: "Tous les jours · 06:00", en: "Every day · 06:00" }, last: { fr: "26/12 · 06:02", en: "26/12 · 06:02" }, status: "ok", next: { fr: "27/12 · 06:00", en: "27/12 · 06:00" } },
      { name: { fr: "Surveillance des mails", en: "Mail watch" }, schedule: { fr: "Tous les jours · 09:00", en: "Every day · 09:00" }, last: { fr: "25/12 · 09:03", en: "25/12 · 09:03" }, status: "ok", next: { fr: "26/12 · 09:00", en: "26/12 · 09:00" } },
      { name: { fr: "Mails urgents", en: "Urgent mail" }, schedule: { fr: "Tous les jours · 10:00", en: "Every day · 10:00" }, last: { fr: "25/12 · 10:05", en: "25/12 · 10:05" }, status: "failed", next: { fr: "26/12 · 10:00", en: "26/12 · 10:00" } },
      { name: { fr: "Sauvegarde locale", en: "Local backup" }, schedule: { fr: "Tous les jours · 23:00", en: "Every day · 23:00" }, last: { fr: "25/12 · 23:00", en: "25/12 · 23:00" }, status: "ok", next: { fr: "26/12 · 23:00", en: "26/12 · 23:00" } }
    ]
  };

  var VIEWS = {
    overview: { title: "viewOverviewTitle", sub: "viewOverviewSub" },
    accounts: { title: "viewAccountsTitle", sub: "viewAccountsSub" },
    models: { title: "viewModelsTitle", sub: "viewModelsSub" },
    briefs: { title: "viewBriefsTitle", sub: "viewBriefsSub" },
    automations: { title: "viewAutomationsTitle", sub: "viewAutomationsSub" }
  };
  var FEATURED_IDS = ["aurora-chat-14b", "forge-code-8b", "brume-30b", "brume-30b:fast", "cedre-27b"];

  function t(key, vars) {
    var dict = I18N[lang] || I18N.fr;
    var s = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.fr[key] || key);
    if (typeof s !== "string") s = String(s);
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; });
    }
    return s;
  }
  function word(key, n) {
    var dict = I18N[lang] || I18N.fr;
    var pair = (dict.words && dict.words[key]) || [key, key];
    return n > 1 ? pair[1] : pair[0];
  }
  function L(obj) {
    if (obj && typeof obj === "object") return obj[lang] != null ? obj[lang] : obj.fr;
    return obj == null ? "" : String(obj);
  }
  function tagLabel(key) {
    var dict = I18N[lang] || I18N.fr;
    return (dict.tags && dict.tags[key]) || key;
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function formatSize(n) {
    var locale = lang === "fr" ? "fr-FR" : "en-US";
    var num;
    try { num = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n); }
    catch (e) { num = String(n).replace(".", lang === "fr" ? "," : "."); }
    return num + " " + t("gbUnit");
  }
  function baseModelOf(m) {
    for (var i = 0; i < state.models.length; i++) {
      var x = state.models[i];
      if (x.provider === m.provider && x.baseId === m.baseId && !x.isVariant) return x;
    }
    return null;
  }
  function groupOf(m) {
    return state.models.filter(function (x) { return x.provider === m.provider && x.baseId === m.baseId; });
  }
  function computeCounts() {
    var lm = state.models.filter(function (m) { return m.provider === "lmstudio"; });
    var om = state.models.filter(function (m) { return m.provider === "omlx"; });
    var lmBases = {}, omBases = {}, omLoaded = {};
    lm.filter(function (m) { return !m.isVariant; }).forEach(function (m) {
      lmBases[m.baseId] = true;
      if (m.loaded) lmBases[m.baseId + ":loaded"] = true;
    });
    om.forEach(function (m) {
      omBases[m.baseId] = true;
      if (m.loaded) omLoaded[m.baseId] = true;
    });
    var lmCount = Object.keys(lmBases).filter(function (k) { return k.indexOf(":loaded") < 0; }).length;
    var lmLoaded = Object.keys(lmBases).filter(function (k) { return k.indexOf(":loaded") >= 0; }).length;
    var omCount = Object.keys(omBases).length;
    var omVariants = om.filter(function (m) { return m.isVariant; }).length;
    var omLoadedCount = Object.keys(omLoaded).length;
    return {
      lmCount: lmCount,
      lmLoaded: lmLoaded,
      omCount: omCount,
      omLoaded: omLoadedCount,
      variants: omVariants,
      total: lmCount + omCount,
      entries: state.models.length,
      loaded: lmLoaded + omLoadedCount
    };
  }
  function summaryText(c) {
    var out = c.loaded + " " + word("loaded", c.loaded) + " · " + c.total + " " + word("models", c.total);
    if (c.variants) out += " (+ " + c.variants + " " + word("variants", c.variants) + " oMLX)";
    out += " · LM Studio (" + c.lmCount + ") · oMLX (" + c.omCount + ")";
    return out;
  }
  function providerLabel(provider) { return provider === "omlx" ? "oMLX" : "LM Studio"; }

  function mailRowHTML(a) {
    var unreadCls = a.unread > 0 ? "gold" : "muted";
    return '<div class="mail-row">' +
      '<span class="dot ok" aria-hidden="true"></span>' +
      '<span class="mail-info"><b>' + escHtml(L(a.name)) + '</b><small>' + escHtml(a.email) + '</small></span>' +
      '<span class="mail-pills"><span class="pill ' + unreadCls + '">' + a.unread + " " + escHtml(word("unread", a.unread)) + '</span><span class="pill ok">' + escHtml(t("connected")) + '</span></span>' +
      '</div>';
  }

  function modelRowHTML(m) {
    var group = groupOf(m);
    var busy = group.some(function (x) { return x.loading; });
    var dotCls = busy ? "loading" : (m.loaded ? "ok" : "");
    var actions;
    if (busy) {
      actions = '<span class="pill gold">' + escHtml(t("loadingBtn")) + '</span>';
    } else if (m.loaded) {
      actions = '<span class="pill gold">' + escHtml(t("loadedBadge")) + '</span>' +
        '<button type="button" class="btn btn-xs model-btn quiet" data-action="unload" data-id="' + escHtml(m.id) + '" title="' + escHtml(t("unloadTitle")) + '">' + escHtml(t("unloadBtn")) + '</button>';
    } else {
      actions = '<button type="button" class="btn btn-xs model-btn" data-action="load" data-id="' + escHtml(m.id) + '">' + escHtml(t("loadBtn")) + '</button>';
    }
    var meta;
    if (m.isVariant) {
      var base = baseModelOf(m);
      meta = t("variantMeta", { name: base ? base.name : m.baseId });
    } else {
      meta = [m.quant, formatSize(m.sizeGo), m.ctx + " ctx"].filter(Boolean).join(" · ");
    }
    var provider = providerLabel(m.provider);
    return '<div class="model-row">' +
      '<div class="model-top"><span class="dot ' + dotCls + '" aria-hidden="true"></span><span class="model-name" title="' + escHtml(m.id) + '">' + escHtml(m.name) + '</span></div>' +
      '<div class="model-actions">' + actions + '</div>' +
      '<div class="model-sub"><span class="provider-tag' + (m.provider === "omlx" ? " omlx" : "") + '">' + escHtml(provider) + '</span><span class="model-meta">' + escHtml(meta) + '</span></div>' +
      '</div>';
  }

  function providerBlockHTML(provider, c) {
    var list = state.models.filter(function (m) { return m.provider === provider; });
    var baseCount = provider === "omlx" ? c.omCount : c.lmCount;
    var extra = provider === "omlx" && c.variants ? " · + " + c.variants + " " + word("variants", c.variants) : "";
    return '<div class="provider-block"><div class="provider-head"><span>' + escHtml(providerLabel(provider)) + '</span><span>' +
      escHtml(baseCount + " " + word("models", baseCount) + extra) + '</span></div>' +
      list.map(modelRowHTML).join("") + '</div>';
  }

  function kpisHTML() {
    var c = computeCounts();
    var unread = state.accounts.reduce(function (sum, a) { return sum + a.unread; }, 0);
    var connected = state.accounts.length;
    return '<div class="kpi"><span>' + escHtml(t("kpiAccounts")) + '</span><b>' + state.accounts.length + '</b><small>' + escHtml(t("kpiAccountsSub", { n: state.accounts.length })) + '</small></div>' +
      '<div class="kpi"><span>' + escHtml(t("kpiConnected")) + '</span><b class="ok">' + connected + '</b><small>' + escHtml(t("kpiConnectedSub")) + '</small></div>' +
      '<div class="kpi"><span>' + escHtml(t("kpiUnread")) + '</span><b class="gold">' + unread + '</b><small>' + escHtml(t("kpiUnreadSub")) + '</small></div>' +
      '<div class="kpi"><span>' + escHtml(t("kpiLoaded")) + '</span><b class="gold">' + c.loaded + '</b><small>' + escHtml(t("kpiLoadedSub", { total: c.total, variants: c.variants })) + '</small></div>';
  }

  function overviewHTML() {
    var c = computeCounts();
    var featured = FEATURED_IDS.map(function (id) {
      return state.models.filter(function (m) { return m.id === id; })[0];
    }).filter(Boolean);
    var miniBriefs = state.briefs.slice(0, 2).map(function (b) {
      return '<div class="mini-brief"><div class="mini-brief-top"><b>' + escHtml(L(b.title)) + '</b><span class="pill ok">' + escHtml(t("statusDone")) + '</span></div>' +
        '<span class="brief-date">' + escHtml(L(b.meta)) + '</span><p>' + escHtml(L(b.text)) + '</p></div>';
    }).join("");
    return '<div class="overview-grid">' +
      '<div class="stack">' +
        '<section class="widget"><div class="widget-head"><h3>📬 ' + escHtml(t("accountsTitle")) + '</h3><span class="widget-sub">' + escHtml(t("accountsSub")) + '</span></div>' +
          '<div class="row-list">' + state.accounts.map(mailRowHTML).join("") + '</div>' +
          '<div class="widget-foot"><button type="button" class="link-btn" data-action="goto" data-view="accounts">' + escHtml(t("manageAccounts")) + ' →</button></div></section>' +
        '<section class="widget"><div class="widget-head"><h3>🧠 ' + escHtml(t("modelsTitle")) + '</h3><span class="widget-sub">' + escHtml(t("modelsSub")) + '</span></div>' +
          '<div class="models-summary">' + escHtml(summaryText(c)) + '</div>' +
          featured.map(modelRowHTML).join("") +
          '<div class="widget-foot"><button type="button" class="link-btn" data-action="goto" data-view="models">' + escHtml(t("viewAllModels", { n: c.total })) + ' →</button></div></section>' +
      '</div>' +
      '<div class="stack">' +
        '<section class="widget"><div class="widget-head"><h3>📰 ' + escHtml(t("briefsTitle")) + '</h3><span class="widget-sub">' + escHtml(t("briefsSub")) + '</span></div>' +
          miniBriefs +
          '<div class="widget-foot"><button type="button" class="link-btn" data-action="goto" data-view="briefs">' + escHtml(t("viewAllBriefs")) + ' →</button></div></section>' +
        '<section class="widget"><div class="widget-head"><h3>🧪 ' + escHtml(t("tipsTitle")) + '</h3></div>' +
          '<ol class="tips"><li>' + escHtml(t("tip1")) + '</li><li>' + escHtml(t("tip2")) + '</li><li>' + escHtml(t("tip3")) + '</li></ol></section>' +
      '</div></div>';
  }

  function accountsHTML() {
    var cards = state.accounts.map(function (a) {
      var checked = a.lastMin === 0 ? t("checkedNow") : t("checkedAgo", { n: a.lastMin });
      var tags = a.tags.map(function (k) { return '<span class="tag">' + escHtml(tagLabel(k)) + '</span>'; }).join("");
      return '<article class="account-card">' +
        '<div class="account-top"><div class="account-id"><span class="dot ok" aria-hidden="true"></span><div><h3>' + escHtml(L(a.name)) + '</h3><div class="account-email">' + escHtml(a.email) + '</div></div></div>' +
        '<span class="pill ok">' + escHtml(t("connected")) + '</span></div>' +
        '<div class="account-stats"><div class="stat"><span>' + escHtml(t("unreadLabel")) + '</span><b class="' + (a.unread ? "gold" : "") + '">' + a.unread + '</b></div>' +
        '<div class="stat"><span>' + escHtml(t("lastCheckLabel")) + '</span><b class="stat-small">' + escHtml(checked) + '</b></div></div>' +
        '<div class="tags">' + tags + '</div>' +
        '<button type="button" class="btn btn-xs account-check" data-action="check" data-id="' + escHtml(a.id) + '"' + (a.checking ? " disabled" : "") + '>↻ ' + escHtml(a.checking ? t("checkingBtn") : t("checkBtn")) + '</button>' +
        '</article>';
    }).join("");
    return '<div class="account-grid">' + cards + '</div><p class="widget-hint">' + escHtml(t("accountsHint")) + '</p>';
  }

  function modelsHTML() {
    var c = computeCounts();
    return '<section class="widget"><div class="widget-head"><h3>🧠 ' + escHtml(t("modelsTitle")) + '</h3><span class="widget-sub">' + escHtml(t("modelsSub")) + '</span></div>' +
      '<div class="models-summary" aria-live="polite">' + escHtml(summaryText(c)) + '</div>' +
      providerBlockHTML("lmstudio", c) + providerBlockHTML("omlx", c) +
      '<p class="widget-hint">' + escHtml(t("modelsHint")) + '</p></section>';
  }

  function briefsHTML() {
    return '<div class="brief-list">' + state.briefs.map(function (b, i) {
      return '<details class="brief-card"' + (i === 0 ? " open" : "") + '><summary><span class="brief-title">' + escHtml(L(b.title)) + '</span>' +
        '<span class="brief-date">' + escHtml(L(b.meta)) + '</span><span class="pill ok">' + escHtml(t("statusDone")) + '</span></summary>' +
        '<p class="brief-body">' + escHtml(L(b.text)) + '</p></details>';
    }).join("") + '</div>';
  }

  function automationsHTML() {
    var cols = [t("colAutomation"), t("colSchedule"), t("colLast"), t("colStatus"), t("colNext")];
    var head = '<div class="auto-row head"><span>' + escHtml(cols[0]) + '</span><span>' + escHtml(cols[1]) + '</span><span>' + escHtml(cols[2]) + '</span><span>' + escHtml(cols[3]) + '</span><span>' + escHtml(cols[4]) + '</span></div>';
    var rows = state.automations.map(function (a) {
      var pillCls = a.status === "ok" ? "ok" : (a.status === "failed" ? "bad" : "muted");
      var pillTxt = a.status === "ok" ? t("statusOk") : (a.status === "failed" ? t("statusFailed") : t("statusWaiting"));
      return '<div class="auto-row">' +
        '<span class="auto-name">' + escHtml(L(a.name)) + '</span>' +
        '<span class="auto-cell auto-muted" data-label="' + escHtml(cols[1]) + '">' + escHtml(L(a.schedule)) + '</span>' +
        '<span class="auto-cell auto-muted" data-label="' + escHtml(cols[2]) + '">' + escHtml(L(a.last)) + '</span>' +
        '<span class="auto-cell" data-label="' + escHtml(cols[3]) + '"><span class="pill ' + pillCls + '">' + escHtml(pillTxt) + '</span></span>' +
        '<span class="auto-cell auto-muted" data-label="' + escHtml(cols[4]) + '">' + escHtml(L(a.next)) + '</span>' +
        '</div>';
    }).join("");
    return '<div class="auto-table">' + head + rows + '</div><p class="widget-hint">' + escHtml(t("autoHint")) + '</p>';
  }

  function syncThemeBtn() {
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    var light = root.getAttribute("data-theme") === "light";
    b.textContent = light ? "🌙" : "☀️";
    var label = light ? t("themeToDark") : t("themeToLight");
    b.setAttribute("aria-label", label);
    b.title = label;
  }

  function render() {
    var c = computeCounts();
    var meta = VIEWS[state.view] || VIEWS.overview;
    document.getElementById("view-title").textContent = t(meta.title);
    document.getElementById("view-sub").textContent = t(meta.sub);

    Array.prototype.forEach.call(document.querySelectorAll(".app-nav-btn"), function (b) {
      var on = b.getAttribute("data-view") === state.view;
      b.classList.toggle("is-active", on);
      if (on) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    document.getElementById("nav-accounts-count").textContent = state.accounts.length;
    document.getElementById("nav-models-count").textContent = c.loaded;
    document.getElementById("nav-models-count").title = t("kpiLoaded");
    document.getElementById("nav-briefs-count").textContent = state.briefs.length;
    document.getElementById("nav-automations-count").textContent = state.automations.length;

    var kpis = document.getElementById("kpis");
    if (state.view === "overview") {
      kpis.hidden = false;
      kpis.style.display = "";
      kpis.innerHTML = kpisHTML();
    } else {
      kpis.hidden = true;
      kpis.style.display = "none";
      kpis.innerHTML = "";
    }

    var html;
    if (state.view === "accounts") html = accountsHTML();
    else if (state.view === "models") html = modelsHTML();
    else if (state.view === "briefs") html = briefsHTML();
    else if (state.view === "automations") html = automationsHTML();
    else html = overviewHTML();
    document.getElementById("view-root").innerHTML = html;

    var rb = document.getElementById("refresh-demo");
    if (rb) {
      rb.disabled = !!state.refreshing;
      rb.className = "btn btn-sm" + (state.refreshing ? " is-spinning" : "");
      var label = state.refreshing ? t("refreshing") : t("refresh");
      rb.innerHTML = "↻ " + escHtml(label);
      rb.setAttribute("aria-label", label);
    }
    syncThemeBtn();
  }

  function applyLang() {
    root.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (el) {
      el.textContent = t(el.getAttribute("data-t"));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-t-aria]"), function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-t-aria")));
    });
    document.title = t("pageTitle");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("metaDesc"));
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-l") === lang ? "true" : "false");
    });
    render();
  }

  function toggleModel(id, load) {
    var m = null;
    for (var i = 0; i < state.models.length; i++) {
      if (state.models[i].id === id) { m = state.models[i]; break; }
    }
    if (!m) return;
    var group = groupOf(m);
    if (group.some(function (x) { return x.loading; })) return;
    var target = !!load;
    if (target && group.every(function (x) { return x.loaded; })) return;
    if (!target && group.every(function (x) { return !x.loaded; })) return;
    m.loading = true;
    render();
    setTimeout(function () {
      group.forEach(function (x) { x.loaded = target; x.loading = false; });
      render();
    }, 900);
  }

  function checkAccount(id) {
    var a = null;
    for (var i = 0; i < state.accounts.length; i++) {
      if (state.accounts[i].id === id) { a = state.accounts[i]; break; }
    }
    if (!a || a.checking) return;
    a.checking = true;
    render();
    setTimeout(function () {
      a.checking = false;
      a.lastMin = 0;
      render();
    }, 750);
  }

  try {
    var savedTheme = localStorage.getItem("dashweb-pages-theme");
    if (savedTheme === "light" || savedTheme === "dark") root.setAttribute("data-theme", savedTheme);
  } catch (e) {}

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") === "light";
      var next = light ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("dashweb-pages-theme", next); } catch (e) {}
      syncThemeBtn();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-l");
      if (next !== "fr" && next !== "en") return;
      lang = next;
      try { localStorage.setItem("snx-lang", lang); } catch (e) {}
      applyLang();
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".app-nav-btn"), function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-view");
      if (!VIEWS[v]) return;
      state.view = v;
      render();
    });
  });

  var viewRoot = document.getElementById("view-root");
  viewRoot.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!el || el.disabled) return;
    var action = el.getAttribute("data-action");
    if (action === "load") toggleModel(el.getAttribute("data-id"), true);
    else if (action === "unload") toggleModel(el.getAttribute("data-id"), false);
    else if (action === "goto") {
      var v = el.getAttribute("data-view");
      if (VIEWS[v]) { state.view = v; render(); }
    } else if (action === "check") checkAccount(el.getAttribute("data-id"));
  });

  var refreshBtn = document.getElementById("refresh-demo");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      if (state.refreshing) return;
      state.refreshing = true;
      render();
      setTimeout(function () {
        state.refreshing = false;
        render();
      }, 650);
    });
  }

  applyLang();
})();
