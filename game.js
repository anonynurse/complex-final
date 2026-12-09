"use strict";

const pageSelect = document.querySelector("#page-select");
const table = document.querySelector("#board");
const bank = document.querySelector("#bank");
const filters = document.querySelector("#sections");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");
const reset = document.querySelector("#reset");
const dialog = document.querySelector("#reset-dialog");
const storagePrefix = "complex-final-progress-v1:";
const games = new Map(studyTables.map((page) => [page.id, createGame(page)]));
let game;
let selected = null;
let dragged = null;

for (const { id, title } of studyTables) {
  pageSelect.add(new Option(title, id));
}

function createGame(page) {
  const cells = new Map();
  const tokens = new Map();
  const filterByColumn = page.sectionFilters === "columns";
  const sections = filterByColumn ? page.headers.slice(1) : [];
  if (page.sectionFilters === "rows") sections.push(...page.rows.map(({ heading }) => heading));
  page.rows.forEach((row, rowIndex) => row.cells.forEach((answers, columnIndex) => {
    const id = `${rowIndex}-${columnIndex}`;
    const label = `${row.heading}, ${page.headers[columnIndex + 1]}`;
    const sectionIndex = filterByColumn ? columnIndex : rowIndex;
    const cellTokens = answers.map((text, i) => {
      const token = { id: `${id}-${i}`, text, sectionIndex };
      tokens.set(token.id, token);
      return token;
    });
    cells.set(id, { id, label, tokens: cellTokens });
  }));

  const order = [...new Set([...tokens.values()].map(({ text }) => text))];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const placed = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storagePrefix + page.id) || "[]");
    if (Array.isArray(saved)) {
      saved.filter((id) => tokens.has(id)).forEach((id) => placed.add(id));
    }
  } catch {
    // The current session still works when browser storage is unavailable.
  }
  return { page, cells, tokens, order, placed, sections, section: sections.length ? 0 : null };
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function status(message, state = "") {
  feedback.textContent = message;
  feedback.dataset.state = state;
}

function renderPage() {
  game = games.get(location.hash.slice(1)) || games.values().next().value;
  const { page } = game;
  selected = null;
  dragged = null;
  pageSelect.value = page.id;
  document.querySelector("#page-title").textContent = page.title;
  document.querySelector("#table-note").textContent = page.note;
  document.querySelector("#table-scroll").scrollLeft = 0;
  table.dataset.page = page.id;

  const widths = node("colgroup");
  page.widths.forEach((width) => {
    const col = node("col");
    col.style.width = `${width}%`;
    widths.append(col);
  });
  const header = node("thead");
  const headerRow = header.insertRow();
  page.headers.forEach((text) => {
    const th = node("th", "", text);
    th.scope = "col";
    headerRow.append(th);
  });
  const body = node("tbody");
  page.rows.forEach((row, rowIndex) => {
    const tr = body.insertRow();
    const th = node("th", "", row.heading);
    th.scope = "row";
    if (row.note) th.append(node("span", "row-note", row.note));
    tr.append(th);
    row.cells.forEach((_, columnIndex) => {
      const td = tr.insertCell();
      td.dataset.cell = `${rowIndex}-${columnIndex}`;
      renderCell(td);
    });
  });
  table.replaceChildren(widths, header, body);
  renderFilters();
  renderBank();
  renderProgress();
  readyStatus();
}

function renderCell(td) {
  const cell = game.cells.get(td.dataset.cell);
  if (cell.tokens.length === 0) {
    const blank = node("span", "blank-cell", "—");
    blank.title = "Blank in the source table";
    td.replaceChildren(blank);
    return;
  }
  const placed = cell.tokens.filter((token) => game.placed.has(token.id));
  const remaining = cell.tokens.length - placed.length;
  td.replaceChildren(...placed.map(({ text }) => node("span", "placed", text)));
  if (remaining) {
    const target = node("button", "target", cell.tokens.length === 1 ? "Place answer" : `${remaining} left`);
    target.type = "button";
    target.setAttribute("aria-label", `${cell.label}. ${remaining} ${remaining === 1 ? "answer" : "answers"} left`);
    td.append(target);
  }
}

function renderFilters() {
  const { page, sections } = game;
  filters.hidden = sections.length === 0;
  filters.replaceChildren();
  if (sections.length === 0) return;
  if (page.sectionFilters === "columns") {
    const control = node("div", "system-filter-control");
    const label = node("label", "", "Filter by system");
    const select = node("select", "system-filter");
    select.id = "system-filter";
    label.htmlFor = select.id;
    sections.forEach((section, index) => select.add(new Option(section, index)));
    select.add(new Option("All systems", ""));
    select.value = game.section ?? "";
    control.append(label, select);
    filters.append(control);
    return;
  }
  [...sections, "All"].forEach((label, index) => {
    const section = index < sections.length ? index : null;
    const button = node("button", "filter", label);
    button.type = "button";
    button.dataset.section = section ?? "";
    button.setAttribute("aria-pressed", String(game.section === section));
    filters.append(button);
  });
}

function renderBank() {
  const counts = new Map();
  for (const token of game.tokens.values()) {
    if (game.placed.has(token.id) || (game.section !== null && game.section !== token.sectionIndex)) continue;
    counts.set(token.text, (counts.get(token.text) || 0) + 1);
  }

  const pills = [];
  for (const text of game.order) {
    const count = counts.get(text);
    if (!count) continue;
    const button = node("button", "pill", text);
    button.type = "button";
    button.draggable = true;
    button.dataset.answer = text;
    button.setAttribute("aria-pressed", String(selected === text));
    if (count > 1) {
      const badge = node("span", "pill-count", `×${count}`);
      badge.setAttribute("aria-hidden", "true");
      button.append(badge);
      button.setAttribute("aria-label", `${text}, ${count} available`);
    }
    pills.push(button);
  }
  const count = [...counts.values()].reduce((total, value) => total + value, 0);
  document.querySelector("#remaining").textContent = `${count} left`;
  const message = game.placed.size === game.tokens.size ? "Table complete." : "Section complete. Choose another section.";
  bank.replaceChildren(...(pills.length ? pills : [node("p", "pill-empty", message)]));
}

function renderProgress() {
  const { placed, tokens } = game;
  progress.max = tokens.size;
  progress.value = placed.size;
  document.querySelector("#score").textContent = `${placed.size} / ${tokens.size}`;
  reset.disabled = placed.size === 0;
}

function readyStatus() {
  if (game.placed.size === game.tokens.size) {
    status("Table complete. Reset to practice again.", "correct");
    return;
  }
  status("Select an answer pill to begin.");
}

function selectPill(value) {
  selected = value;
  for (const pill of bank.querySelectorAll(".pill")) {
    pill.setAttribute("aria-pressed", String(pill.dataset.answer === selected));
  }
  if (selected) status("Answer selected. Choose its cell.");
  else readyStatus();
}

function saveProgress() {
  try {
    localStorage.setItem(storagePrefix + game.page.id, JSON.stringify([...game.placed]));
  } catch {
    // Progress remains available in this tab.
  }
}

function place(td, answer, fromKeyboard = false) {
  if (!answer) {
    readyStatus();
    return;
  }
  const cell = game.cells.get(td.dataset.cell);
  const match = cell.tokens.find((token) => token.text === answer && !game.placed.has(token.id));
  const target = td.querySelector(".target");
  if (!match) {
    status(`Try again. That answer doesn’t belong in ${cell.label}.`, "wrong");
    target?.classList.add("wrong");
    setTimeout(() => target?.classList.remove("wrong"), 600);
    return;
  }
  game.placed.add(match.id);
  selected = null;
  saveProgress();
  renderCell(td);
  renderBank();
  renderProgress();
  if (fromKeyboard) (td.querySelector(".target") || table.querySelector(".target") || reset).focus();
  if (game.placed.size === game.tokens.size) readyStatus();
  else status(`Correct. Added to ${cell.label}.`, "correct");
}

pageSelect.addEventListener("change", () => { location.hash = pageSelect.value; });
window.addEventListener("hashchange", renderPage);

function changeSection(value) {
  game.section = value === "" ? null : Number(value);
  selected = null;
  bank.scrollTop = 0;
  renderBank();
  readyStatus();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;
  changeSection(button.dataset.section);
  renderFilters();
  filters.querySelector('[aria-pressed="true"]').focus();
});
filters.addEventListener("change", (event) => {
  if (event.target.matches(".system-filter")) changeSection(event.target.value);
});
bank.addEventListener("click", (event) => {
  const pill = event.target.closest(".pill");
  if (pill) selectPill(pill.dataset.answer === selected ? null : pill.dataset.answer);
});
bank.addEventListener("dragstart", (event) => {
  const pill = event.target.closest(".pill");
  if (!pill) return;
  dragged = pill.dataset.answer;
  selectPill(dragged);
  event.dataTransfer.setData("text/plain", dragged);
  event.dataTransfer.effectAllowed = "move";
});
bank.addEventListener("dragend", () => {
  dragged = null;
  table.querySelector(".drag-over")?.classList.remove("drag-over");
});
table.addEventListener("click", (event) => {
  const target = event.target.closest(".target");
  if (target) place(target.closest("td"), selected, event.detail === 0);
});
table.addEventListener("dragover", (event) => {
  const target = event.target.closest("td")?.querySelector(".target");
  if (!target || !dragged) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  table.querySelector(".drag-over")?.classList.remove("drag-over");
  target.classList.add("drag-over");
});
table.addEventListener("dragleave", (event) => {
  const td = event.target.closest("td");
  if (td && !td.contains(event.relatedTarget)) td.querySelector(".drag-over")?.classList.remove("drag-over");
});
table.addEventListener("drop", (event) => {
  const td = event.target.closest("td");
  if (!td?.querySelector(".target") || !dragged) return;
  event.preventDefault();
  td.querySelector(".drag-over")?.classList.remove("drag-over");
  place(td, dragged);
  dragged = null;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialog.open && selected) selectPill(null);
});
reset.addEventListener("click", () => dialog.showModal());
dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "reset") return;
  dialog.returnValue = "";
  game.placed.clear();
  game.section = game.sections.length ? 0 : null;
  saveProgress();
  renderPage();
  status("Table reset. Select an answer pill to begin.");
});
renderPage();
