const page = document.querySelector(".page");
const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".header__menu-button");
const themeButton = document.querySelector(".header__theme-button");
const toast = document.querySelector(".toast");
const views = document.querySelectorAll(".view");
const menuLinks = document.querySelectorAll(".menu__link");
const loadInput = document.querySelector("#load-input");

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("toast_visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("toast_visible"), 3000);
}

// Modo claro e escuro
function applyColorTheme(colorTheme) {
  const isDark = colorTheme === "dark";
  page.classList.toggle("page_theme_dark", isDark);
  themeButton.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
}

function getInitialColorTheme() {
  const saved = loadColorTheme();

  if (saved === "dark" || saved === "light") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

themeButton.addEventListener("click", () => {
  const next = page.classList.contains("page_theme_dark") ? "light" : "dark";
  applyColorTheme(next);
  saveColorTheme(next);
});

// Menu lateral
function setMenuOpen(isOpen) {
  menu.classList.toggle("menu_opened", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("menu_opened"));
});

menu.addEventListener("click", (event) => {
  if (event.target === menu || event.target.classList.contains("menu__link")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("menu_opened")) {
    setMenuOpen(false);
  }
});

// Abas: o endereço (#caminho, #desafios...) decide qual aparece
let currentViewId = null;

function showCurrentView() {
  const viewIds = [...views].map((view) => view.id);
  const hashId = window.location.hash.slice(1);
  const currentId = viewIds.includes(hashId) ? hashId : "caminho";

  if (currentId === currentViewId) {
    return;
  }

  const isFirstView = currentViewId === null;
  currentViewId = currentId;

  views.forEach((view) => {
    view.classList.toggle("view_hidden", view.id !== currentId);
  });

  menuLinks.forEach((link) => {
    link.classList.toggle("menu__link_active", link.getAttribute("href") === `#${currentId}`);
  });

  if (currentId === "caminho" && scrollToCurrentStep()) {
    return;
  }

  if (!isFirstView) {
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", showCurrentView);

// Salvar e carregar progresso em arquivo
document.querySelector("#save-button").addEventListener("click", () => {
  downloadProgress(progress);
  showToast("Arquivo de progresso baixado.");
});

loadInput.addEventListener("change", () => {
  const file = loadInput.files[0];

  if (!file) {
    return;
  }

  readProgressFile(file)
    .then((loaded) => {
      const confirmed = window.confirm(
        "Carregar este arquivo vai substituir o progresso atual deste navegador. Continuar?",
      );

      if (confirmed) {
        replaceProgress(loaded);
        renderAll();
        setMenuOpen(false);
        showToast("Progresso carregado.");
      }
    })
    .catch(() => {
      showToast("Esse arquivo não é um progresso válido.");
    })
    .finally(() => {
      loadInput.value = "";
    });
});

document.querySelector("#reset-button").addEventListener("click", () => {
  const confirmed = window.confirm(
    "Isso apaga todo o seu progresso neste navegador: exercícios, desafios e revisões. Não dá para desfazer. Se quiser guardar uma cópia, use \"Salvar progresso\" antes. Continuar?",
  );

  if (confirmed) {
    replaceProgress(createEmptyProgress());
    renderAll();
    setMenuOpen(false);
    window.scrollTo(0, 0);
    showToast("Progresso zerado.");
  }
});

// Popup
document.querySelector(".popup__close").addEventListener("click", closePopup);

popup.addEventListener("click", (event) => {
  if (event.target === popup) {
    closePopup();
  }
});

document.querySelector("#challenge-button").addEventListener("click", generateChallenge);
document.querySelector("#review-button").addEventListener("click", openRandomReview);

// Impede o navegador de voltar para a rolagem antiga ao recarregar.
window.history.scrollRestoration = "manual";

applyColorTheme(getInitialColorTheme());
renderAll();
showCurrentView();
