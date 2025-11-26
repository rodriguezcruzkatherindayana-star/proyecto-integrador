const API_BASE_URL = "https://rickandmortyapi.com/api/character";
const THEME_KEY = "rm-preferred-theme";

const elements = {
  body: document.body,
  themeToggle: document.getElementById("theme-toggle"),
  themeLabel: document.querySelector(".theme-toggle__label"),
  themeIcon: document.querySelector(".theme-toggle__icon"),
  form: document.getElementById("search-form"),
  nameInput: document.getElementById("name-input"),
  statusSelect: document.getElementById("status-filter"),
  clearButton: document.getElementById("clear-button"),
  results: document.getElementById("results"),
  statusMessage: document.getElementById("status-message"),
  cardTemplate: document.getElementById("card-template"),
};

const Theme = {
  LIGHT: "light",
  DARK: "dark",
};

const init = () => {
  setupTheme();
  setupForm();
  loadCharacters();
};

const getPreferredTheme = () => {
  const storedTheme = localStorage.getItem(THEME_KEY);
  if (storedTheme) {
    return storedTheme;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? Theme.DARK : Theme.LIGHT;
};

const applyTheme = (theme) => {
  elements.body.dataset.theme = theme;
  const isDark = theme === Theme.DARK;

  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.setAttribute(
    "aria-label",
    isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
  );
  elements.themeLabel.textContent = isDark ? "Modo oscuro" : "Modo claro";
  elements.themeIcon.textContent = isDark ? "🌜" : "🌞";
};

const setupTheme = () => {
  const theme = getPreferredTheme();
  applyTheme(theme);

  elements.themeToggle.addEventListener("click", () => {
    const nextTheme = elements.body.dataset.theme === Theme.DARK ? Theme.LIGHT : Theme.DARK;
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
};

const setupForm = () => {
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const filters = getFiltersFromForm();
    loadCharacters(filters);
  });

  elements.form.addEventListener("reset", () => {
    window.requestAnimationFrame(() => {
      loadCharacters();
    });
  });
};

const getFiltersFromForm = () => {
  const name = elements.nameInput.value.trim();
  const status = elements.statusSelect.value;

  return {
    name,
    status,
  };
};

const setFormDisabled = (isDisabled) => {
  elements.form
    .querySelectorAll("input, select, button")
    .forEach((control) => {
      control.disabled = isDisabled;
    });
};

const setStatusMessage = (message = "", state = "") => {
  elements.statusMessage.textContent = message;

  if (state) {
    elements.statusMessage.dataset.state = state;
  } else {
    elements.statusMessage.removeAttribute("data-state");
  }
};

const buildCard = (character) => {
  const { name, status, species, origin, location, episode, image } = character;
  const fragment = elements.cardTemplate.content.cloneNode(true);

  const card = fragment.querySelector(".card");
  const cardImage = fragment.querySelector(".card__image");
  const cardTitle = fragment.querySelector(".card__title");
  const statusBadge = fragment.querySelector(".badge");
  const speciesField = fragment.querySelector('[data-field="species"]');
  const originField = fragment.querySelector('[data-field="origin"]');
  const locationField = fragment.querySelector('[data-field="location"]');
  const appearancesField = fragment.querySelector('[data-field="appearances"]');

  card.setAttribute("tabindex", "0");
  cardTitle.textContent = name;

  cardImage.src = image;
  cardImage.alt = `Retrato de ${name}`;

  statusBadge.textContent = status;
  statusBadge.dataset.status = status;

  speciesField.textContent = species ?? "Desconocido";
  originField.textContent = origin?.name ?? "Desconocido";
  locationField.textContent = location?.name ?? "Desconocido";
  appearancesField.textContent = `${episode?.length ?? 0} episodio${
    episode?.length === 1 ? "" : "s"
  }`;

  return fragment;
};

const renderCharacters = (characters) => {
  elements.results.innerHTML = "";

  if (!characters || characters.length === 0) {
    setStatusMessage("No encontramos personajes con esos criterios. Intenta con otra búsqueda.", "empty");
    return;
  }

  const fragment = document.createDocumentFragment();
  characters.forEach((character) => {
    fragment.appendChild(buildCard(character));
  });

  elements.results.appendChild(fragment);
  setStatusMessage(
    `Mostrando ${characters.length} personaje${characters.length === 1 ? "" : "s"}.`,
    "success",
  );
};

const renderError = (message) => {
  elements.results.innerHTML = "";
  setStatusMessage(message, "error");
};

const fetchCharacters = async ({ name = "", status = "" } = {}) => {
  const url = new URL(API_BASE_URL);
  if (name) {
    url.searchParams.set("name", name);
  }
  if (status) {
    url.searchParams.set("status", status);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const error = new Error("Error al consultar la API");
    error.status = response.status;
    throw error;
  }

  return response.json();
};

const loadCharacters = async (filters = {}) => {
  try {
    setFormDisabled(true);
    setStatusMessage("Cargando personajes...", "loading");

    const data = await fetchCharacters(filters);
    renderCharacters(data.results ?? []);
  } catch (error) {
    if (error.status === 404) {
      renderCharacters([]);
      return;
    }

    renderError(
      "No pudimos cargar los datos. Verifica tu conexión a internet e inténtalo nuevamente.",
    );
    console.error(error);
  } finally {
    setFormDisabled(false);
  }
};

document.addEventListener("DOMContentLoaded", init);

