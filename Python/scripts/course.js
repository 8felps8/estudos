/*
  Regras do caminho: o que está concluído, o que está liberado e o progresso.
*/

COURSE_THEMES.forEach((theme) => {
  theme.exercises.forEach((exercise) => {
    exercise.themeId = theme.id;
  });
});

const ALL_EXERCISES = COURSE_THEMES.flatMap((theme) => theme.exercises);

let progress = loadProgress();

function isExerciseDone(exercise) {
  return Boolean(progress.exercises[exercise.id]);
}

function isExerciseUnlocked(exercise) {
  const index = ALL_EXERCISES.indexOf(exercise);
  return index === 0 || isExerciseDone(ALL_EXERCISES[index - 1]);
}

function getCurrentExercise() {
  return ALL_EXERCISES.find((exercise) => !isExerciseDone(exercise));
}

function getNextExercise(exercise) {
  const index = ALL_EXERCISES.indexOf(exercise);
  return ALL_EXERCISES[index + 1];
}

function getThemeDoneCount(theme) {
  return theme.exercises.filter(isExerciseDone).length;
}

function isThemeDone(theme) {
  return getThemeDoneCount(theme) === theme.exercises.length;
}

function getCompletedDays() {
  const firstPending = COURSE_THEMES.findIndex((theme) => !isThemeDone(theme));
  return firstPending === -1 ? COURSE_THEMES.length : firstPending;
}

function getDoneExercises() {
  return ALL_EXERCISES.filter(isExerciseDone);
}

function isChallengeDone(challenge) {
  return Boolean(progress.challenges[challenge.id]);
}

function isChallengeUnlocked(challenge) {
  return getCompletedDays() >= challenge.requires;
}

function getReviewCount() {
  return Object.values(progress.reviews).reduce(
    (total, count) => total + (Number(count) || 0),
    0,
  );
}

function completeExercise(exercise, attempts) {
  if (!isExerciseDone(exercise)) {
    progress.exercises[exercise.id] = {
      doneAt: new Date().toISOString(),
      attempts,
    };
    saveProgress(progress);
  }
}

function completeChallenge(challenge) {
  if (!isChallengeDone(challenge)) {
    progress.challenges[challenge.id] = { doneAt: new Date().toISOString() };
    saveProgress(progress);
  }
}

function registerReview(exercise) {
  progress.reviews[exercise.id] = (progress.reviews[exercise.id] || 0) + 1;
  saveProgress(progress);
}

function replaceProgress(newProgress) {
  progress = newProgress;
  saveProgress(progress);
}
