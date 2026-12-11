/*
  Funções para criar elementos na página.
  Os textos usam textContent (nunca innerHTML), então nenhum texto vira HTML.
*/

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

// Texto entre crases (`assim`) vira código.
function appendInlineText(parent, text) {
  text.split("`").forEach((part, index) => {
    if (!part) {
      return;
    }

    if (index % 2 === 1) {
      parent.append(createElement("code", "rich__code", part));
    } else {
      parent.append(part);
    }
  });

  return parent;
}

function createRichContent(items) {
  const wrapper = createElement("div", "rich");

  items.forEach((item) => {
    if (typeof item === "string") {
      wrapper.append(appendInlineText(createElement("p", "rich__paragraph"), item));
    } else if (item.code) {
      wrapper.append(createElement("pre", "rich__pre", item.code));
    } else if (item.list) {
      const list = createElement("ul", "rich__list");

      item.list.forEach((listItem) => {
        list.append(appendInlineText(createElement("li", "rich__list-item"), listItem));
      });

      wrapper.append(list);
    }
  });

  return wrapper;
}

function createProgressBar(label, value, total, isLarge) {
  const percent = total === 0 ? 0 : Math.round((value / total) * 100);
  const wrapper = createElement("div", "progress");
  const head = createElement(
    "p",
    isLarge ? "progress__head progress__head_size_large" : "progress__head",
  );
  const bar = createElement(
    "div",
    isLarge ? "progress__bar progress__bar_size_large" : "progress__bar",
  );
  const fill = createElement("div", "progress__fill");

  head.append(createElement("span", "", label));
  head.append(createElement("span", "", isLarge ? `${percent}%` : `${value}/${total}`));

  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-label", label);
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");
  bar.setAttribute("aria-valuenow", String(percent));
  fill.style.width = `${percent}%`;

  bar.append(fill);
  wrapper.append(head, bar);
  return wrapper;
}
