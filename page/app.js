// The page code. It is plain JavaScript, because a browser cannot run TypeScript.
// Text from other sites goes in with textContent only, never as HTML.
"use strict";
(() => {
  const main = document.getElementById("page");
  const all = [...(window.EDITIONS ?? [])].sort();
  const loaded = {};
  window.addEdition = (edition) => { loaded[edition.date] = edition; };

  // ---------- Small tools ----------

  /** Makes one element. A string becomes text. */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
    return node;
  }
  const web = (url) => (/^https?:\/\//.test(url) ? url : "#");
  const link = (url, ...children) => el("a", { href: web(url), target: "_blank", rel: "noopener noreferrer" }, ...children);
  const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const show = (iso, options) => new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", options);
  const longDay = (iso) => show(iso, { weekday: "long", month: "long", day: "numeric" });
  // Tutorials can be from an earlier year, so show the year if it is not the year of the edition.
  const shortDay = (iso, edition) => show(iso, { month: "short", day: "numeric", ...(iso.slice(0, 4) === edition.slice(0, 4) ? {} : { year: "numeric" }) });
  const mins = (n) => `${Math.round(n)} min`;

  // ---------- Memory: ticks and quiz answers stay in this browser ----------

  const memory = {};
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)) ?? memory[key] ?? {}; } catch { return memory[key] ?? {}; } },
    set(key, value) { memory[key] = value; try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* this browser does not keep data */ } },
  };
  const keyOf = (date) => `learn:${date}`;
  function change(date, part, name, value) {
    const state = store.get(keyOf(date));
    state[part] = { ...state[part], [name]: value };
    store.set(keyOf(date), state);
  }

  async function copy(text, button) {
    const before = button.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = el("textarea", { class: "sr" });
      area.value = text;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    button.textContent = "Copied";
    setTimeout(() => { button.textContent = before; }, 1600);
  }

  // ---------- Parts of the page ----------

  const band = (id, ...children) => el("section", { class: "band", id }, el("div", { class: "in" }, ...children));

  function card(item, first, date) {
    const thumb = el("div", { class: "thumb" }, el("span", {}, item.source));
    if (item.image) {
      const img = el("img", { src: web(item.image), alt: "", loading: "lazy", referrerpolicy: "no-referrer" });
      img.addEventListener("error", () => img.remove());
      thumb.append(img);
    }
    if (first) thumb.append(el("i", {}, "Start here"));
    thumb.append(el("b", {}, mins(item.minutes)));
    const a = link(item.url,
      thumb,
      el("h3", {}, item.title),
      item.originalTitle && el("p", { class: "was" }, `Original title: ${item.originalTitle}`),
      el("p", { class: "dim" }, `${item.author}, ${item.updated ? `updated ${shortDay(item.updated, date)}` : shortDay(item.date, date)}`),
      item.labels?.length ? el("p", { class: "dim labels" }, item.labels.join(" · ")) : null,
      el("p", {}, item.summary),
    );
    a.className = "card";
    return a;
  }

  function startHere(e) {
    const state = store.get(keyOf(e.date));
    const left = el("p", { class: "left", "aria-live": "polite" });
    const rows = e.start.map((s) => {
      const box = el("input", { type: "checkbox", "aria-label": `Done: ${s.title}` });
      box.checked = Boolean(state.done?.[s.kind]);
      const row = el("li", {},
        el("span", { class: "tick" }, box),
        el("span", {}, el("small", {}, s.label), s.url ? link(s.url, s.title) : el("a", { href: "#task" }, s.title)),
        el("time", {}, mins(s.minutes)));
      box.addEventListener("change", () => { change(e.date, "done", s.kind, box.checked); update(); });
      return { row, box, minutes: s.minutes };
    });
    function update() {
      for (const r of rows) r.row.classList.toggle("done", r.box.checked);
      const rest = rows.filter((r) => !r.box.checked).reduce((n, r) => n + r.minutes, 0);
      left.textContent = rest ? `${mins(rest)} left` : "Done for today. The rest is extra.";
    }
    update();
    return el("div", { class: "start" }, el("h2", {}, "Start here"), el("ul", {}, rows.map((r) => r.row)), left);
  }

  const codeBox = (text) => el("pre", { tabindex: "0" }, el("code", {}, text));

  // The TypeScript Playground reads the code from the part of the address after "#src=".
  const playground = (t) => `https://www.typescriptlang.org/play/${t.language === "JavaScript" ? "?noImplicitAny=false&filetype=js" : ""}#src=${encodeURIComponent(t.code)}`;

  function task(t) {
    const button = el("button", { type: "button", class: "btn dark", onclick: () => copy(t.code, button) }, "Copy the code");
    const open = t.language === "Python"
      ? link("https://www.programiz.com/python-programming/online-compiler/", "Open an online Python editor")
      : link(playground(t), "Open in the TypeScript Playground");
    open.className = "btn dark";
    return band("task", el("h2", {}, "Practice"),
      el("div", { class: "task" },
        el("h3", {}, t.title),
        el("div", { class: "cols" },
          el("div", {}, el("p", {}, t.why), el("p", {}, `Time: ${mins(t.minutes)}. Language: ${t.language}.`)),
          el("ol", {}, t.steps.map((s) => el("li", {}, s))))),
      el("div", { class: "save" }, open, button),
      el("div", { class: "code" },
        el("details", {}, el("summary", {}, "See the starter code"), codeBox(t.code)),
        el("details", {}, el("summary", {}, "Get a hint"), el("p", {}, t.hint)),
        el("details", {}, el("summary", {}, "See one good solution"), codeBox(t.solutionCode))));
  }

  /** A short lesson by Claude, only for a week with no beginner tutorial. */
  function lesson(l) {
    return band("lesson", el("h2", {}, "Python basics for AI"), el("h3", {}, l.title),
      el("p", { class: "dim" }, `Written by Claude · ${mins(l.minutes)}`), l.text.map((t) => el("p", {}, t)),
      el("div", { class: "code" }, codeBox(l.code)), el("p", {}, `Result: ${l.result}`),
      el("p", {}, link(l.docs, "Read more in the Python documentation")));
  }

  function quiz(e) {
    const state = store.get(keyOf(e.date));
    const total = el("p", { class: "dim", "aria-live": "polite" });
    const answers = { ...state.quiz };
    const update = () => {
      const given = Object.values(answers);
      total.textContent = given.length ? `${given.filter((a) => a.right).length} of ${given.length} correct. ${e.quiz.length - given.length ? `${e.quiz.length - given.length} to go.` : ""}` : "The questions come from the articles above. Your first answer counts.";
    };
    const questions = e.quiz.map((q, n) => {
      const say = el("p", { class: "say", "aria-live": "polite" });
      const field = el("fieldset", {}, el("legend", {}, q.question));
      const labels = q.options.map((option, i) => {
        const input = el("input", { type: "radio", name: `q${n}`, value: String(i) });
        const label = el("label", {}, input, el("span", {}, option));
        input.addEventListener("change", () => {
          if (answers[n]) return;
          answers[n] = { choice: i, right: i === q.answer, skill: q.skill };
          change(e.date, "quiz", n, answers[n]);
          mark(i);
          update();
        });
        field.append(label);
        return { input, label };
      });
      function mark(choice) {
        field.dataset.done = "";
        labels.forEach(({ input, label }, i) => {
          input.checked = i === choice;
          input.disabled = true;
          if (i === q.answer) label.classList.add("right");
          else if (i === choice) label.classList.add("wrong");
        });
        const right = choice === q.answer;
        say.classList.toggle("no", !right);
        say.replaceChildren(el("b", {}, right ? "Correct. " : "Not this one. "), q.why);
      }
      field.append(say);
      if (answers[n]) mark(answers[n].choice);
      return el("li", {}, field);
    });
    update();
    return band("quiz", el("h2", {}, "Quiz"), total, el("ol", { class: "quiz" }, questions));
  }

  function skillIdea(s) {
    const button = el("button", { type: "button", class: "btn dark", onclick: () => copy(s.file, button) }, "Copy the skill");
    return el("div", {}, el("h2", {}, "Skill idea"), el("h3", {}, s.title), el("p", {}, s.what), el("p", {}, s.where),
      el("details", { class: "code" }, el("summary", {}, "See the skill"), codeBox(s.file)), el("div", { class: "save" }, button));
  }

  function draw(e) {
    const today = localDate(new Date());
    const newest = e.date === all.at(-1);
    const firstOf = (kind) => e.start.find((s) => s.kind === kind)?.url;
    const cards = (items, note, kind) => (items.length
      ? [note ? el("p", { class: "dim" }, note) : null, el("div", { class: "cards" }, items.map((i) => card(i, i.url === firstOf(kind), e.date)))]
      : [el("p", {}, `No new ${kind} passed the checks today.`)]);
    document.title = `${e.title} – AI learning page`;
    document.getElementById("day").textContent = longDay(e.date);
    main.replaceChildren(
      el("div", { class: "in open" },
        el("div", {},
          newest && e.date < today ? el("p", { class: "note" }, "The edition for today is not ready. This is the newest one.") : null,
          el("h1", {}, e.title), el("p", {}, e.intro)),
        startHere(e)),
      band("videos", el("h2", {}, "Videos"), ...cards(e.videos, e.videoNote, "video")),
      band("articles", el("h2", {}, "Articles"), ...cards(e.articles, e.articleNote, "article")),
      ...(e.lesson ? [lesson(e.lesson)] : []),
      task(e.task),
      quiz(e),
      band("ideas", el("div", { class: "two" },
        el("div", {}, el("h2", {}, "App idea"), el("h3", {}, e.app.title), el("p", {}, e.app.what), el("ol", {}, e.app.steps.map((s) => el("li", {}, s)))),
        skillIdea(e.skill))),
      band("focus", el("h2", {}, "Skill focus this week"),
        el("div", { class: "focus" },
          el("div", {}, el("h3", {}, e.focus.title), el("p", {}, e.focus.why)),
          el("div", {}, el("p", {}, e.focus.goal), el("ul", {}, e.focus.signs.map((s) => el("li", {}, s)))))),
      el("footer", { class: "in" }, el("p", { class: "dim" }, e.footer)),
    );
    const at = all.indexOf(e.date);
    const older = document.getElementById("older");
    const newer = document.getElementById("newer");
    older.disabled = at <= 0;
    newer.disabled = at >= all.length - 1;
    older.onclick = () => { location.hash = all[at - 1]; };
    newer.onclick = () => { location.hash = all[at + 1]; };
  }

  // ---------- Load an edition ----------

  function fail(text) {
    main.replaceChildren(el("div", { class: "in empty" }, el("h1", {}, "No edition to show"), el("p", {}, text)));
  }
  let shown = "";
  function open() {
    const wanted = location.hash.slice(1);
    if (shown && !/^\d{4}-/.test(wanted)) return; // a link inside the page, such as #task
    const date = all.includes(wanted) ? wanted : all.at(-1);
    if (!date) return fail("The first run did not make an edition yet.");
    const finish = () => { shown = date; draw(loaded[date]); scrollTo(0, 0); };
    if (loaded[date]) return finish();
    const script = el("script", { src: `editions/${date}.js` });
    script.onload = () => (loaded[date] ? finish() : fail(`The file editions/${date}.js has an error.`));
    script.onerror = () => fail(`The file editions/${date}.js is missing.`);
    document.head.append(script);
  }

  const looks = document.querySelectorAll(".look button");
  function look(name) {
    document.documentElement.dataset.look = name;
    looks.forEach((b) => b.setAttribute("aria-pressed", String(b.value === name)));
  }
  looks.forEach((b) => b.addEventListener("click", () => { look(b.value); try { localStorage.setItem("look", b.value); } catch { /* not kept */ } }));
  look(document.documentElement.dataset.look);

  addEventListener("hashchange", open);
  open();
})();
