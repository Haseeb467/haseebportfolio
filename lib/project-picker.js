// Accessible keyboard navigation for the project combobox.
export function bindPicker(form) {
  const field = (key) => form.elements.namedItem(key);
  const controller = new AbortController();
  const listen = (el, type, handler) =>
    el.addEventListener(type, handler, { signal: controller.signal });
  const project = field("project");
  const picker = form.querySelector("#project-picker");
  const menu = form.querySelector("#project-options");
  let highlighted = 0;
  const options = Array.from(project.options, (option, index) => {
    const row = document.createElement("div");
    row.id = "project-option-" + index;
    row.setAttribute("role", "option");
    row.textContent = option.text;
    listen(row, "pointermove", (event) => {
      if (event.pointerType === "mouse") highlight(index, false);
    });
    listen(row, "click", () => chooseProject(index));
    menu.append(row);
    return row;
  });

  function syncProject() {
    const selected = project.selectedOptions[0];
    picker.querySelector("strong").textContent = selected.text;
    picker.querySelector("small").textContent = selected.dataset.hint;
    options.forEach((option, i) => option.setAttribute("aria-selected", i === project.selectedIndex));
  }
  function highlight(index, scroll = true) {
    options[highlighted].removeAttribute("data-active");
    highlighted = Math.max(0, Math.min(index, options.length - 1));
    const option = options[highlighted];
    option.setAttribute("data-active", "");
    picker.setAttribute("aria-activedescendant", option.id);
    if (!scroll) return;
    if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = option.offsetTop + option.offsetHeight - menu.clientHeight;
  }
  function positionMenu() {
    if (menu.hidden) return;
    const rect = picker.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const above = rect.top - inset - 12;
    const below = innerHeight - rect.bottom - 18;
    const flip = below < Math.min(260, menu.scrollHeight) && above > below;
    menu.classList.toggle("above", flip);
    menu.style.setProperty("--menu-space", Math.max(90, flip ? above : below) + "px");
  }
  function toggleMenu(open) {
    menu.hidden = !open;
    picker.setAttribute("aria-expanded", open);
    if (open) {
      positionMenu();
      highlight(project.selectedIndex);
    } else {
      picker.removeAttribute("aria-activedescendant");
    }
  }
  function chooseProject(index) {
    project.selectedIndex = index;
    project.dispatchEvent(new Event("change", { bubbles: true }));
    toggleMenu(false);
    picker.focus({ preventScroll: true });
  }
  listen(project, "change", syncProject);
  syncProject();
  listen(picker, "click", () => toggleMenu(menu.hidden));
  listen(picker, "keydown", (event) => {
    const key = event.key;
    if (key === "Tab" || key === "Escape") {
      if (!menu.hidden) toggleMenu(false);
      return;
    }
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (menu.hidden) toggleMenu(true);
      else chooseProject(highlighted);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
    event.preventDefault();
    if (menu.hidden) toggleMenu(true);
    if (key === "Home") highlight(0);
    else if (key === "End") highlight(options.length - 1);
    else highlight(highlighted + (key === "ArrowDown" ? 1 : -1));
  });
  listen(document, "pointerdown", (event) => {
    if (!menu.hidden && !picker.parentElement.contains(event.target)) toggleMenu(false);
  });
  listen(window, "resize", positionMenu);

  return () => {
    controller.abort();
    toggleMenu(false);
    menu.replaceChildren();
  };
}
