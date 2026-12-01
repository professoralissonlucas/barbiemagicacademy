console.log("Escola de Magia carregada!");

const landingScreen = document.querySelector("#landing-screen");
const welcomeScreen = document.querySelector("#welcome-screen");
const enterButton = document.querySelector("#enter-button");
const nameForm = document.querySelector("#name-form");
const playerNameInput = document.querySelector("#player-name");
const formError = document.querySelector("#form-error");
const personalMessage = document.querySelector("#personal-message");
const onboardingCard = document.querySelector(".onboarding-card");
const houseSelection = document.querySelector("#house-selection");
const houseRadios = document.querySelectorAll(".house-radio");
const houseCards = document.querySelectorAll(".house-card");
const houseMessage = document.querySelector("#house-message");
const goToLabButton = document.querySelector("#go-to-lab");
const labScreen = document.querySelector("#lab-screen");
const labTitle = document.querySelector("#lab-title");
const backToHousesButton = document.querySelector("#back-to-houses");
const houseTitle = document.querySelector("#house-title");
const spellButtons = document.querySelectorAll(".spell-cast");
const spellMessage = document.querySelector("#spell-message");
let screenTransitionTimer;

window.transitionAcademyScreens = function (outgoingScreens, incomingScreen, focusTarget, onComplete) {
  if (screenTransitionTimer) {
    return;
  }

  const visibleScreens = Array.from(outgoingScreens).filter((screen) => !screen.hidden);
  const finishTransition = () => {
    visibleScreens.forEach((screen) => {
      screen.hidden = true;
      screen.classList.remove("is-leaving");
    });
    incomingScreen.hidden = false;
    if (focusTarget) {
      focusTarget.focus();
    }
    if (onComplete) {
      onComplete();
    }
    screenTransitionTimer = undefined;
  };

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || visibleScreens.length === 0) {
    finishTransition();
    return;
  }

  visibleScreens.forEach((screen) => screen.classList.add("is-leaving"));
  screenTransitionTimer = window.setTimeout(finishTransition, 180);
};

enterButton.addEventListener("click", () => {
  window.transitionAcademyScreens([landingScreen], welcomeScreen, playerNameInput);
});

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const playerName = playerNameInput.value.trim();

  if (!playerName) {
    formError.textContent = "Digite um nome ou apelido para continuar.";
    formError.hidden = false;
    playerNameInput.setAttribute("aria-invalid", "true");
    personalMessage.hidden = true;
    playerNameInput.focus();
    return;
  }

  formError.hidden = true;
  playerNameInput.setAttribute("aria-invalid", "false");
  personalMessage.textContent = `Que bom ter você aqui, ${playerName}! Sua aventura mágica começa agora.`;
  personalMessage.hidden = false;
  nameForm.hidden = true;
  onboardingCard.classList.add("is-choosing-house");
  houseSelection.hidden = false;
});

playerNameInput.addEventListener("input", () => {
  if (playerNameInput.value.trim()) {
    formError.hidden = true;
    playerNameInput.setAttribute("aria-invalid", "false");
  }
});

houseRadios.forEach((houseRadio) => {
  houseRadio.addEventListener("change", () => {
    houseCards.forEach((houseCard) => {
      houseCard.classList.remove("is-selected");
    });

    houseRadio.closest(".house-card").classList.add("is-selected");

    try {
      localStorage.setItem("escolaDeMagiaCasa", houseRadio.value);
      houseMessage.textContent = `Você escolheu a casa ${houseRadio.value}! Que sua jornada mágica seja incrível.`;
    } catch (error) {
      console.error("Não foi possível salvar a casa escolhida no navegador.", error);
      houseMessage.textContent = `Você escolheu a casa ${houseRadio.value}, mas não foi possível salvar a escolha neste navegador.`;
    }

    houseMessage.hidden = false;
    goToLabButton.hidden = false;
  });
});

goToLabButton.addEventListener("click", () => {
  window.transitionAcademyScreens([welcomeScreen], labScreen, labTitle);
});

backToHousesButton.addEventListener("click", () => {
  window.transitionAcademyScreens([labScreen], welcomeScreen, houseTitle);
});

spellButtons.forEach((spellButton) => {
  spellButton.addEventListener("click", () => {
    const spellCard = spellButton.closest(".spell-card");
    const spellEffect = spellCard.querySelector(".spell-effect");

    spellEffect.classList.remove("is-active");
    window.requestAnimationFrame(() => {
      spellEffect.classList.add("is-active");
    });

    spellMessage.textContent = `Feitiço ${spellButton.dataset.spell} lançado!`;
  });
});
