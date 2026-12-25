(() => {
  const search = document.querySelector("#project-search");
  if (search) {
    const cards = [...document.querySelectorAll(".project-card")];
    const buttons = [...document.querySelectorAll("[data-filter]")];
    const count = document.querySelector("#count");
    const reset = document.querySelector("#reset");
    const empty = document.querySelector("#empty");
    let active = "All";
    function update() {
      const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let visible = 0;
      cards.forEach(card => {
        const match = (active === "All" || card.dataset.category === active) &&
          terms.every(term => card.dataset.search.includes(term));
        card.hidden = !match;
        if (match) visible++;
      });
      count.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
      empty.hidden = visible > 0;
      reset.hidden = active === "All" && !search.value;
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === active)));
    }
    function clear() { active = "All"; search.value = ""; update(); }
    buttons.forEach(button => button.addEventListener("click", () => { active = button.dataset.filter; update(); }));
    search.addEventListener("input", update);
    reset.addEventListener("click", clear);
    document.querySelector("#clear-empty").addEventListener("click", clear);
    update();
  }
  const checklist = document.querySelector("#checklist");
  if (checklist) {
    const checks = [...checklist.querySelectorAll("input")];
    const count = document.querySelector("#check-count");
    const progress = document.querySelector("#check-progress");
    function update() {
      const done = checks.filter(c => c.checked).length;
      count.textContent = `${done} of ${checks.length} complete`;
      progress.value = done;
    }
    checks.forEach(c => c.addEventListener("change", update));
    document.querySelector("#reset-check").addEventListener("click", () => { checks.forEach(c => c.checked = false); update(); });
    update();
  }
})();
