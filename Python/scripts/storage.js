/*
  Armazenamento do progresso com localStorage.

  O localStorage é uma "gaveta" do navegador onde o site guarda textos,
  cada um com um nome (chave). Os dados continuam lá depois de fechar a aba,
  mas valem só para este navegador neste computador.

  Como ele só guarda texto, usamos:
  - JSON.stringify(objeto) para transformar o objeto em texto ao salvar;
  - JSON.parse(texto) para transformar o texto de volta em objeto ao ler.

  Formato do progresso:
  {
    version: 1,
    exercises: { "1.1": { doneAt: "2026-12-11T20:00:00.000Z", attempts: 2 } },
    challenges: { "d1": { doneAt: "..." } },
    reviews: { "1.1": 3 }
  }
*/

const PROGRESS_KEY = "estudos-python-progresso";
const COLOR_THEME_KEY = "estudos-python-tema";

function createEmptyProgress() {
  return { version: 1, exercises: {}, challenges: {}, reviews: {} };
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidProgress(data) {
  return (
    isPlainObject(data) &&
    isPlainObject(data.exercises) &&
    (data.challenges === undefined || isPlainObject(data.challenges)) &&
    (data.reviews === undefined || isPlainObject(data.reviews))
  );
}

function toProgress(data) {
  return {
    version: 1,
    exercises: data.exercises,
    challenges: data.challenges || {},
    reviews: data.reviews || {},
  };
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);

    if (!saved) {
      return createEmptyProgress();
    }

    const data = JSON.parse(saved);
    return isValidProgress(data) ? toProgress(data) : createEmptyProgress();
  } catch (error) {
    return createEmptyProgress();
  }
}

function saveProgress(progressToSave) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressToSave));
    return true;
  } catch (error) {
    return false;
  }
}

function downloadProgress(progressToSave) {
  const today = new Date().toISOString().slice(0, 10);
  const content = JSON.stringify(
    { ...progressToSave, savedAt: new Date().toISOString() },
    null,
    2,
  );
  const file = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = `progresso-python-${today}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function readProgressFile(file) {
  return file.text().then((text) => {
    const data = JSON.parse(text);

    if (!isValidProgress(data)) {
      throw new Error("Arquivo de progresso inválido");
    }

    return toProgress(data);
  });
}

function loadColorTheme() {
  try {
    return localStorage.getItem(COLOR_THEME_KEY);
  } catch (error) {
    return null;
  }
}

function saveColorTheme(colorTheme) {
  try {
    localStorage.setItem(COLOR_THEME_KEY, colorTheme);
  } catch (error) {
    // Sem localStorage, o tema só não fica salvo para a próxima visita.
  }
}
