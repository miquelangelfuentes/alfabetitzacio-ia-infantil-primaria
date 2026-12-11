"use strict";

const get = id => document.getElementById(id);
const cerca = get("query");
const etapa = get("stage");
const tema = get("theme");
const modalitat = get("mode");
const form = get("filters");
const results = get("entries");
const collation = new Intl.Collator("ca");
const normalized = text => String(text).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const indexed = activitats.map(item => ({
  ...item,
  search: normalized([item.id, item.nom, item.resum, item.objectiu, item.marc, itineraris[item.tram], temes[item.tema][0]].join(" ")),
}));
const terms = [...glossari].sort((a, b) => collation.compare(a[0], b[0]));
let view = "activitats";

function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(label, href) {
  const node = element("a", label);
  node.href = href;
  return node;
}

function source(page, lastPage = page) {
  const range = lastPage === page ? `pàgina ${page}` : `pàgines ${page}–${lastPage}`;
  const pdf = link(`PDF original en anglès, ${range}`, `assets/AI_Literacy_Early_Learning_Classroom.pdf#page=${page}`);
  pdf.hreflang = "en";
  return pdf;
}

function options(select, initial, entries) {
  select.add(new Option(initial, ""));
  entries.forEach(([value, name]) => select.add(new Option(name, value)));
}

function field(list, label, value, ordered = false) {
  const content = element("dd");
  if (Array.isArray(value)) {
    const items = element(ordered ? "ol" : "ul");
    value.forEach(text => items.append(element("li", text)));
    content.append(items);
  } else if (typeof value === "string") {
    content.textContent = value;
  } else {
    content.append(value);
  }
  list.append(element("dt", label), content);
}

function card(item, material = false) {
  const key = material ? `${item.id}-M` : item.id;
  const entry = element("details", "", "entry");
  entry.id = key;
  entry.style.setProperty("--accent", temes[item.tema][1]);
  const summary = element("summary");
  summary.append(element("span", item.nom, "entry-title"));
  const metadata = element("span", "", "entry-meta");
  for (const text of [itineraris[item.tram], temes[item.tema][0], key]) metadata.append(element("span", text));
  summary.append(metadata);
  const body = element("div", "", "entry-body");
  const list = element("dl");
  if (material) {
    field(list, "Proposta de fitxa", item.material);
    field(list, "Proposta relacionada", link(`Obriu ${item.id}`, `#fitxa=${item.id}`));
  } else {
    body.append(element("p", item.resum));
    field(list, "Durada", item.durada);
    field(list, "Modalitat", item.mode);
    field(list, "Objectiu d’aprenentatge", item.objectiu);
    field(list, "Preparació i materials", item.materials);
    field(list, "Seqüència d’aula", item.passos, true);
    field(list, "Evidència d’aprenentatge", item.evidencies);
    field(list, "Suports i adaptacions", item.suport);
    field(list, "Encaix curricular orientatiu", item.marc);
    field(list, "Correspondències curriculars", link("Consulteu l’encaix de l’etapa", `correspondencies.html#tram-${item.tram}`));
    field(list, "Material de suport", link("Obriu la proposta de fitxa", `#fitxa=${key}-M`));
  }
  const position = Number(item.id.slice(-2));
  field(list, "Autoria de la proposta original", `${item.autor} - ${item.tram === "inici" ? "K–2" : "3–5"}, proposta ${position}`);
  field(list, "Font", source(item.inici, item.fi));
  field(list, "Enllaç directe", link(`Obriu ${key}`, `#fitxa=${key}`));
  body.append(list);
  entry.append(summary, body);
  return entry;
}

function render() {
  const words = normalized(cerca.value).trim().split(/\s+/).filter(Boolean);
  const visible = haystack => words.every(word => haystack.includes(word));
  for (const id of ["field-stage", "field-theme", "field-mode"]) get(id).hidden = view === "glossari";
  if (view === "glossari") {
    const filtered = terms.filter(term => visible(normalized(term.slice(0, 3).join(" "))));
    const list = element("dl", "", "glossary");
    for (const [ca, en, description, page] of filtered) {
      const term = element("dt", ca);
      const original = element("span", ` - ${en}`);
      original.lang = "en";
      term.append(original);
      const meaning = element("dd", description);
      meaning.append(document.createTextNode(" "), source(page));
      list.append(term, meaning);
    }
    results.replaceChildren(list);
    get("status").textContent = filtered.length ? `${filtered.length} ${filtered.length === 1 ? "terme" : "termes"}` : "Cap terme. Proveu una altra cerca.";
    return;
  }
  const material = view === "materials";
  const shown = indexed.filter(item => (!etapa.value || item.tram === etapa.value)
    && (!tema.value || item.tema === tema.value) && (!modalitat.value || item.mode === modalitat.value)
    && visible(`${item.search} ${normalized(item.id)}-m ${normalized(item.material.join(" "))}`));
  results.replaceChildren(...shown.map(item => card(item, material)));
  const label = material ? (shown.length === 1 ? "material" : "materials") : (shown.length === 1 ? "proposta didàctica" : "propostes didàctiques");
  get("status").textContent = shown.length ? `${shown.length} ${label}` : "Cap resultat. Proveu una altra cerca o esborreu els filtres.";
}

function reset() {
  for (const control of [cerca, etapa, tema, modalitat]) control.value = "";
}

function navigate() {
  const match = /^#fitxa=((?:INI|PRI)-A\d\d)(-M)?$/.exec(location.hash);
  if (!match || !indexed.some(item => item.id === match[1])) return;
  view = match[2] ? "materials" : "activitats";
  get("views").querySelector(`[value="${view}"]`).checked = true;
  reset();
  render();
  const entry = get(match[1] + (match[2] || ""));
  entry.open = true;
  entry.querySelector("summary").focus();
}

function refresh() {
  if (location.hash.startsWith("#fitxa=")) history.replaceState(null, "", "#cataleg");
  render();
}

options(etapa, "Tots els trams", Object.entries(itineraris));
options(tema, "Tots els temes", Object.entries(temes).map(([id, [label]]) => [id, label]));
options(modalitat, "Totes les opcions", [...new Set(activitats.map(item => item.mode))].map(mode => [mode, mode]));

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("input", refresh);
form.addEventListener("reset", event => {
  event.preventDefault();
  reset();
  refresh();
  cerca.focus();
});
get("views").addEventListener("change", event => {
  view = event.target.value;
  refresh();
});
window.addEventListener("hashchange", navigate);
render();
navigate();
