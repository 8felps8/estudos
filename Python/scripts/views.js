/*
  Desenha as abas: Caminho, Desafios, Refrescar memória e Objetivo alcançado.
*/

const STEP_OFFSETS = ["", "unit__step_offset_right", "", "unit__step_offset_left"];

let lastReviewId = null;

function getStepState(exercise) {
  if (isExerciseDone(exercise)) {
    return { modifier: "step_state_done", label: "concluído" };
  }

  if (isExerciseUnlocked(exercise)) {
    return { modifier: "step_state_current", label: "liberado" };
  }

  return { modifier: "step_state_locked", label: "bloqueado" };
}

function createStep(exercise, index) {
  const item = createElement("li", "unit__step");
  const state = getStepState(exercise);
  const button = createElement("button", `step ${state.modifier}`);

  if (STEP_OFFSETS[index % STEP_OFFSETS.length]) {
    item.classList.add(STEP_OFFSETS[index % STEP_OFFSETS.length]);
  }

  button.type = "button";
  button.dataset.exerciseId = exercise.id;
  button.disabled = state.modifier === "step_state_locked";
  button.setAttribute("aria-label", `Exercício ${exercise.id}: ${exercise.title} (${state.label})`);
  button.append(
    createElement("span", "step__code", state.modifier === "step_state_done" ? `✓ ${exercise.id}` : exercise.id),
    createElement("span", "step__label", exercise.title),
  );
  button.addEventListener("click", () => openExercise(exercise, "path"));

  item.append(button);
  return item;
}

function createUnit(theme) {
  const unit = createElement("li", "unit");
  const head = createElement("div", "unit__head");
  const info = createElement("div", "unit__info");
  const lesson = createElement("details", "unit__lesson");
  const lessonBody = createRichContent(theme.lesson);
  const steps = createElement("ol", "unit__steps");
  const doneCount = getThemeDoneCount(theme);

  unit.id = `modulo-${theme.id}`;

  if (isThemeDone(theme)) {
    unit.classList.add("unit_state_done");
  } else if (!isExerciseUnlocked(theme.exercises[0])) {
    unit.classList.add("unit_state_locked");
  }

  info.append(
    createElement(
      "p",
      "unit__day",
      `Módulo ${theme.id} · ${doneCount}/${theme.exercises.length} exercícios`,
    ),
    createElement("h3", "unit__title", theme.title),
  );
  head.append(createElement("span", "unit__number", String(theme.id)), info);

  lessonBody.classList.add("unit__lesson-body");
  lesson.append(createElement("summary", "unit__lesson-toggle", "Ler a explicação"), lessonBody);

  theme.exercises.forEach((exercise, index) => {
    steps.append(createStep(exercise, index));
  });

  unit.append(head, createElement("p", "unit__summary", theme.summary), lesson, steps);
  return unit;
}

function renderPath() {
  const path = document.querySelector(".path");
  const openLessons = [...path.querySelectorAll(".unit__lesson")].map((lesson) => lesson.open);

  path.replaceChildren(...COURSE_THEMES.map(createUnit));

  // Mantém abertas as explicações que o aluno já tinha aberto.
  path.querySelectorAll(".unit__lesson").forEach((lesson, index) => {
    lesson.open = Boolean(openLessons[index]);
  });
}

// Rola o Caminho até o exercício atual. Se nada foi feito ainda, fica no topo.
function scrollToCurrentStep() {
  const current = getCurrentExercise();

  if (!current || current === ALL_EXERCISES[0]) {
    return false;
  }

  const step = document.querySelector(`[data-exercise-id="${current.id}"]`);

  if (!step) {
    return false;
  }

  step.scrollIntoView({ block: "center" });
  return true;
}

function openChallenge(challenge) {
  openExercise(challenge, "challenge");
}

function generateChallenge() {
  const unlocked = CHALLENGES.filter(isChallengeUnlocked);
  const pending = unlocked.filter((challenge) => !isChallengeDone(challenge));
  const pool = pending.length > 0 ? pending : unlocked;

  if (pool.length > 0) {
    openChallenge(pool[Math.floor(Math.random() * pool.length)]);
  }
}

function renderChallenges() {
  const status = document.querySelector("#challenge-status");
  const button = document.querySelector("#challenge-button");
  const list = document.querySelector(".challenges");
  const unlocked = CHALLENGES.filter(isChallengeUnlocked);
  const doneCount = unlocked.filter(isChallengeDone).length;
  const nextLocked = CHALLENGES.find((challenge) => !isChallengeUnlocked(challenge));

  if (unlocked.length === 0) {
    status.textContent = `Conclua o Módulo ${CHALLENGES[0].requires} do caminho para liberar o primeiro desafio.`;
  } else {
    status.textContent = `Você concluiu ${doneCount} de ${unlocked.length} desafios liberados.`;

    if (nextLocked) {
      status.textContent += ` O próximo é liberado ao concluir o Módulo ${nextLocked.requires}.`;
    }
  }

  button.disabled = unlocked.length === 0;

  list.replaceChildren(
    ...CHALLENGES.map((challenge) => {
      const item = createElement("li", "challenges__item");
      const isUnlocked = isChallengeUnlocked(challenge);
      const isDone = isChallengeDone(challenge);
      const card = createElement("button", isDone ? "challenge challenge_state_done" : "challenge");
      let meta = `Libera no Módulo ${challenge.requires}`;

      if (isDone) {
        meta = "✓ Concluído";
      } else if (isUnlocked) {
        meta = "Liberado";
      }

      card.type = "button";
      card.disabled = !isUnlocked;
      card.append(
        createElement("span", "challenge__meta", meta),
        createElement("span", "challenge__title", challenge.title),
      );
      card.addEventListener("click", () => openChallenge(challenge));
      item.append(card);
      return item;
    }),
  );
}

function openRandomReview() {
  const done = getDoneExercises();
  const options = done.length > 1 ? done.filter((exercise) => exercise.id !== lastReviewId) : done;

  if (options.length === 0) {
    return;
  }

  const exercise = options[Math.floor(Math.random() * options.length)];
  lastReviewId = exercise.id;
  openExercise(exercise, "review");
}

function renderReview() {
  const status = document.querySelector("#review-status");
  const button = document.querySelector("#review-button");
  const doneCount = getDoneExercises().length;

  if (doneCount === 0) {
    status.textContent = "Você ainda não concluiu nenhum exercício. Comece pelo Caminho!";
  } else {
    status.textContent = `${doneCount} exercícios concluídos para revisar. Revisões feitas até agora: ${getReviewCount()}.`;
  }

  button.disabled = doneCount === 0;
}

function createSkillList(themes, isDone) {
  const list = createElement("ul", "skills");

  themes.forEach((theme) => {
    theme.skills.forEach((skill) => {
      list.append(
        createElement("li", isDone ? "skills__item skills__item_state_done" : "skills__item", skill),
      );
    });
  });

  return list;
}

function createGoalSection(title) {
  const section = createElement("section", "goal__section");
  section.append(createElement("h3", "goal__subtitle", title));
  return section;
}

function createStatItem(value, label) {
  const item = createElement("li", "stats__item");
  item.append(createElement("p", "stats__value", value), createElement("p", "stats__label", label));
  return item;
}

function renderGoal() {
  const goal = document.querySelector(".goal");
  const doneThemes = COURSE_THEMES.filter(isThemeDone);
  const pendingThemes = COURSE_THEMES.filter((theme) => !isThemeDone(theme));
  const doneExercises = getDoneExercises().length;
  const doneChallenges = CHALLENGES.filter(isChallengeDone).length;

  const overview = createGoalSection("Seu avanço");
  const stats = createElement("ul", "stats");
  stats.append(
    createStatItem(`${doneExercises}/${ALL_EXERCISES.length}`, "Exercícios"),
    createStatItem(`${doneThemes.length}/${COURSE_THEMES.length}`, "Módulos concluídos"),
    createStatItem(`${doneChallenges}/${CHALLENGES.length}`, "Desafios"),
    createStatItem(String(getReviewCount()), "Revisões"),
  );
  overview.append(
    createProgressBar("Caminho concluído", doneExercises, ALL_EXERCISES.length, true),
    stats,
  );

  const learned = createGoalSection("Skills desenvolvidas");
  learned.append(
    doneThemes.length > 0
      ? createSkillList(doneThemes, true)
      : createElement("p", "goal__empty", "Conclua o Módulo 1 para ganhar suas primeiras skills."),
  );

  const toLearn = createGoalSection("O que ainda vai aprender");
  toLearn.append(
    pendingThemes.length > 0
      ? createSkillList(pendingThemes, false)
      : createElement("p", "goal__empty", "Você concluiu todo o caminho. Parabéns!"),
  );

  const days = createGoalSection("Progresso por módulo");
  const dayList = createElement("ol", "goal__days");
  COURSE_THEMES.forEach((theme) => {
    const item = createElement("li", "goal__day");
    item.append(
      createProgressBar(
        `Módulo ${theme.id} · ${theme.title}`,
        getThemeDoneCount(theme),
        theme.exercises.length,
        false,
      ),
    );
    dayList.append(item);
  });
  days.append(dayList);

  goal.replaceChildren(overview, learned, toLearn, days);
}

function renderAll() {
  renderPath();
  renderChallenges();
  renderReview();
  renderGoal();
}
