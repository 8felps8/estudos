/*
  Popup de exercício: enunciado, ajuda, resposta e feedback de melhoria.
  Modos:
  - path: exercício do caminho (conclui e libera o próximo)
  - review: Refrescar memória (não muda o progresso, só conta a revisão)
  - challenge: desafio
*/

const popup = document.querySelector(".popup");
const popupContent = popup.querySelector(".popup__content");

const TYPE_LABELS = {
  choice: "Múltipla escolha",
  fill: "Complete",
  practice: "Prática no Python",
};

function normalizeAnswer(text, keepSpaces) {
  let value = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/'/g, '"')
    .replace(/^=/, "")
    .replace(/^\{\{/, "")
    .replace(/\}\}$/, "")
    .trim();

  value = keepSpaces ? value.replace(/\s+/g, " ") : value.replace(/\s+/g, "");
  return value;
}

function getExerciseTag(exercise, mode) {
  if (mode === "challenge") {
    return `Desafio · Difícil · liberado no Módulo ${exercise.requires}`;
  }

  const base = `${exercise.id} · ${TYPE_LABELS[exercise.type]} · Módulo ${exercise.themeId}`;
  return mode === "review" ? `Refrescar memória · ${base}` : base;
}

function showFeedback(container, { success, title, text, tip }) {
  container.className = success
    ? "feedback feedback_type_success"
    : "feedback feedback_type_error";
  container.replaceChildren();
  container.append(createElement("p", "feedback__title", title));
  container.append(appendInlineText(createElement("p", "feedback__text"), text));

  if (tip) {
    container.append(createElement("p", "feedback__tip-title", "Como melhorar"));
    container.append(appendInlineText(createElement("p", "feedback__text"), tip));
  }

  container.hidden = false;
}

function createActionButton(text, isPrimary, onClick) {
  const button = createElement(
    "button",
    isPrimary ? "button button_type_primary" : "button",
    text,
  );
  button.type = "button";
  button.addEventListener("click", onClick);
  return button;
}

function closePopup() {
  popup.close();
}

function goToModule(themeId) {
  closePopup();
  window.location.hash = "#caminho";
  showCurrentView();
  const unit = document.getElementById(`modulo-${themeId}`);

  if (unit) {
    unit.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function showAfterSuccessActions(actions, exercise, mode) {
  actions.replaceChildren();

  if (mode === "path") {
    const next = getNextExercise(exercise);

    if (next && next.themeId === exercise.themeId) {
      actions.append(
        createActionButton("Próximo exercício", true, () => openExercise(next, "path")),
      );
    } else if (next) {
      actions.append(
        createActionButton(`Ir para o Módulo ${next.themeId}`, true, () =>
          goToModule(next.themeId),
        ),
      );
    }
  }

  if (mode === "review") {
    actions.append(createActionButton("Sortear outro", true, openRandomReview));
  }

  actions.append(createActionButton("Fechar", false, closePopup));
}

function handleSuccess(exercise, mode, attempts) {
  if (mode === "path") {
    completeExercise(exercise, attempts);
  } else if (mode === "review") {
    registerReview(exercise);
  } else if (mode === "challenge") {
    completeChallenge(exercise);
  }

  renderAll();
}

function buildChoiceAnswer(exercise, answerArea, onAnswer) {
  const options = createElement("div", "exercise__options");
  let selectedIndex = null;

  exercise.options.forEach((option, index) => {
    const button = createElement("button", "option");
    button.type = "button";
    appendInlineText(button, option.text);
    button.addEventListener("click", () => {
      options.querySelectorAll(".option").forEach((item) => {
        item.classList.remove("option_selected");
      });
      button.classList.add("option_selected");
      selectedIndex = index;
    });
    options.append(button);
  });

  answerArea.append(options);

  return {
    canAnswer: () => selectedIndex !== null,
    check: () => {
      const buttons = options.querySelectorAll(".option");
      const chosen = buttons[selectedIndex];
      const option = exercise.options[selectedIndex];
      const success = selectedIndex === exercise.answer;

      chosen.classList.remove("option_selected");

      if (success) {
        chosen.classList.add("option_state_correct");
        buttons.forEach((button) => {
          button.disabled = true;
        });
      } else {
        chosen.classList.add("option_state_wrong");
        chosen.disabled = true;
      }

      selectedIndex = null;
      onAnswer(success, option.feedback);
    },
  };
}

function buildFillAnswer(exercise, answerArea, onAnswer, submit) {
  const input = createElement("input", "exercise__input");
  input.type = "text";
  input.placeholder = exercise.placeholder || "Sua resposta";
  input.setAttribute("aria-label", "Sua resposta");
  input.autocomplete = "off";
  input.spellcheck = false;
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      submit();
    }
  });
  answerArea.append(input);

  return {
    canAnswer: () => input.value.trim() !== "",
    check: () => {
      const answer = normalizeAnswer(input.value, exercise.keepSpaces);
      const success = exercise.accepted.some(
        (accepted) => normalizeAnswer(accepted, exercise.keepSpaces) === answer,
      );

      if (success) {
        input.disabled = true;
      }

      onAnswer(success, success ? exercise.rightFeedback : exercise.wrongFeedback);
    },
    focus: () => input.focus(),
  };
}

function buildPracticeAnswer(exercise, answerArea, onAnswer, updateButton) {
  const list = createElement("ul", "checklist");

  exercise.checklist.forEach((itemText) => {
    const item = createElement("li", "checklist__item");
    const label = createElement("label", "checklist__label");
    const box = createElement("input", "checklist__box");
    box.type = "checkbox";
    box.addEventListener("change", updateButton);
    label.append(box);
    appendInlineText(label, itemText);
    item.append(label);
    list.append(item);
  });

  answerArea.append(createElement("h3", "exercise__subtitle", "Checklist"));
  answerArea.append(list);

  return {
    canAnswer: () =>
      [...list.querySelectorAll(".checklist__box")].every((box) => box.checked),
    check: () => {
      list.querySelectorAll(".checklist__box").forEach((box) => {
        box.disabled = true;
      });
      onAnswer(true, "Você concluiu todos os itens do checklist.");
    },
  };
}

function buildExercise(exercise, mode) {
  const wrapper = createElement("article", "exercise");
  const helpButton = createElement("button", "exercise__help-button", "Ajuda");
  const help = createRichContent(exercise.help || []);
  const answerArea = createElement("div", "exercise__answer");
  const actions = createElement("div", "exercise__actions");
  const feedback = createElement("div", "feedback");
  const type = mode === "challenge" ? "practice" : exercise.type;
  const answerButton = createElement(
    "button",
    "button button_type_primary",
    type === "practice" ? "Concluir" : "Responder",
  );
  let attempts = 0;
  let answer = null;

  wrapper.append(createElement("p", "exercise__tag", getExerciseTag(exercise, mode)));

  const title = createElement("h2", "exercise__title", exercise.title);
  title.id = "popup-title";
  wrapper.append(title);
  wrapper.append(createRichContent(exercise.statement));

  if (exercise.steps) {
    const steps = createElement("ol", "exercise__steps");

    exercise.steps.forEach((step) => {
      steps.append(appendInlineText(createElement("li", "rich__list-item"), step));
    });

    wrapper.append(createElement("h3", "exercise__subtitle", "Passo a passo"));
    wrapper.append(steps);
  }

  helpButton.type = "button";
  helpButton.setAttribute("aria-expanded", "false");
  help.classList.add("exercise__help");
  help.hidden = true;
  helpButton.addEventListener("click", () => {
    help.hidden = !help.hidden;
    helpButton.setAttribute("aria-expanded", String(!help.hidden));
    helpButton.textContent = help.hidden ? "Ajuda" : "Esconder ajuda";
  });
  wrapper.append(helpButton, help);

  function updateButton() {
    answerButton.disabled = !answer.canAnswer();
  }

  function onAnswer(success, text) {
    if (success) {
      showFeedback(feedback, {
        success: true,
        title: type === "practice" ? "Muito bem!" : "Correto!",
        text,
        tip: exercise.tip,
      });
      handleSuccess(exercise, mode, attempts);
      showAfterSuccessActions(actions, exercise, mode);
    } else {
      showFeedback(feedback, {
        success: false,
        title: "Ainda não",
        text: `${text} Tente de novo.`,
      });
      updateButton();
    }
  }

  function submit() {
    if (!answer.canAnswer()) {
      return;
    }

    attempts += 1;
    answer.check();
  }

  if (type === "choice") {
    answer = buildChoiceAnswer(exercise, answerArea, onAnswer);
    answerArea.addEventListener("click", updateButton);
  } else if (type === "fill") {
    answer = buildFillAnswer(exercise, answerArea, onAnswer, submit);
    answerArea.addEventListener("input", updateButton);
  } else {
    answer = buildPracticeAnswer(exercise, answerArea, onAnswer, updateButton);
  }

  answerButton.type = "button";
  answerButton.addEventListener("click", submit);
  actions.append(answerButton);
  updateButton();

  feedback.hidden = true;
  feedback.setAttribute("aria-live", "polite");

  wrapper.append(answerArea, feedback, actions);
  return { element: wrapper, focus: answer.focus };
}

function openExercise(exercise, mode) {
  const { element, focus } = buildExercise(exercise, mode);
  popupContent.replaceChildren(element);

  if (!popup.open) {
    popup.showModal();
  }

  popup.scrollTop = 0;

  if (focus) {
    focus();
  }
}
