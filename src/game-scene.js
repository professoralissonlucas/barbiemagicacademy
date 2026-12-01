(function () {
  "use strict";

  const MAP_LIMIT = 13.2;
  const PLAYER_SPEED = 4.2;
  const PLAYER_RADIUS = 0.38;
  const INTERACTION_RANGE = 2.25;
  const KEY_DIRECTIONS = {
    w: [0, -1],
    arrowup: [0, -1],
    s: [0, 1],
    arrowdown: [0, 1],
    a: [-1, 0],
    arrowleft: [-1, 0],
    d: [1, 0],
    arrowright: [1, 0]
  };

  const landmarks = [
    {
      id: "academy-castle",
      kind: "castle",
      name: "Castelo da Academia",
      x: 0,
      z: -11,
      markerHeight: 7.7,
      clickHeight: 2.8,
      approach: { x: 0, z: -7.5 },
      collisionRadius: 2.7,
      dialogues: [
        "As torres guardam os registros das antigas turmas de magia.",
        "Dizem que uma estrela aparece no alto do castelo quando alguém aprende algo novo."
      ]
    },
    {
      id: "academy-fountain",
      kind: "fountain",
      name: "Fonte dos Desejos",
      x: 0,
      z: 0,
      markerHeight: 2.2,
      clickHeight: 0.7,
      approach: { x: 0, z: 2.2 },
      collisionRadius: 1.55,
      dialogues: [
        "A água brilha quando alguém compartilha um desejo gentil.",
        "Uma moeda não é necessária: uma boa ideia já é magia suficiente."
      ]
    },
    {
      id: "west-garden",
      kind: "garden",
      name: "Jardim das Estrelas",
      x: -8,
      z: 0,
      markerHeight: 1.8,
      clickHeight: 0.45,
      approach: { x: -5.2, z: 0.2 },
      collisionRadius: 2.05,
      dialogues: [
        "Estas flores abrem suas pétalas quando recebem luz e cuidado.",
        "Cada canteiro tem cores diferentes para atrair pequenas fadas."
      ]
    },
    {
      id: "east-garden",
      kind: "garden",
      name: "Jardim da Lua",
      x: 8,
      z: 0,
      markerHeight: 1.8,
      clickHeight: 0.45,
      approach: { x: 5.2, z: 0.2 },
      collisionRadius: 2.05,
      dialogues: [
        "Este jardim fica prateado quando a lua aparece.",
        "A jardineira Nia sabe o nome de cada planta encantada."
      ]
    },
    {
      id: "academy-gate",
      kind: "gate",
      name: "Portão da Academia",
      x: 0,
      z: 12.5,
      markerHeight: 3.8,
      clickHeight: 1.6,
      approach: { x: 0, z: 9.5 },
      dialogues: [
        "Bem-vinda à Academia! Por aqui chegam novas histórias todos os dias.",
        "O portão só se abre para quem traz curiosidade e gentileza."
      ]
    },
    { id: "tree-1", kind: "tree", x: -12, z: -10, color: "#e9a1ca", interactive: false, collisionRadius: 0.72 },
    { id: "tree-2", kind: "tree", x: -12, z: -4, color: "#c5a5dc", interactive: false, collisionRadius: 0.72 },
    { id: "tree-3", kind: "tree", x: -12, z: 5, color: "#e9a1ca", interactive: false, collisionRadius: 0.72 },
    { id: "tree-4", kind: "tree", x: -10, z: 11, color: "#c5a5dc", interactive: false, collisionRadius: 0.72 },
    { id: "tree-5", kind: "tree", x: 12, z: -10, color: "#c5a5dc", interactive: false, collisionRadius: 0.72 },
    { id: "tree-6", kind: "tree", x: 12, z: -4, color: "#e9a1ca", interactive: false, collisionRadius: 0.72 },
    { id: "tree-7", kind: "tree", x: 12, z: 5, color: "#c5a5dc", interactive: false, collisionRadius: 0.72 },
    { id: "tree-8", kind: "tree", x: 10, z: 11, color: "#e9a1ca", interactive: false, collisionRadius: 0.72 }
  ];

  const characters = [
    {
      id: "maia",
      kind: "character",
      name: "Maia",
      role: "Estudante da Casa Estrela",
      x: -4.5,
      z: 5.5,
      outfit: "#9b72c7",
      hair: "#70435f",
      accent: "#f7d58b",
      dialogues: [
        "Oi! Estou tentando descobrir por que as estrelas brilham mais perto da biblioteca.",
        "A professora Liora disse que observar com calma também é uma forma de magia."
      ]
    },
    {
      id: "ravi",
      kind: "character",
      name: "Ravi",
      role: "Estudante da Casa Dragão",
      x: 5,
      z: 5.5,
      outfit: "#ce6d89",
      hair: "#503744",
      accent: "#f4c76d",
      dialogues: [
        "Estou praticando um feitiço para fazer as folhas dançarem.",
        "Meu segredo? Tentar de novo e pedir ajuda quando preciso."
      ]
    },
    {
      id: "professor-liora",
      kind: "character",
      name: "Professora Liora",
      role: "Professora de Encantamentos",
      x: -4.5,
      z: -5,
      outfit: "#7777ae",
      hair: "#754c68",
      accent: "#f6d78e",
      hat: true,
      dialogues: [
        "Uma boa encantadora começa escutando antes de lançar qualquer feitiço.",
        "Experimente combinar imaginação, paciência e um Lumos bem brilhante."
      ]
    },
    {
      id: "nia",
      kind: "character",
      name: "Nia",
      role: "Jardineira da Academia",
      x: -5.3,
      z: 3.3,
      outfit: "#75a57d",
      hair: "#805440",
      accent: "#f3ca72",
      hat: true,
      dialogues: [
        "Cuido dos jardins com água, carinho e um pouquinho de pó de estrelas.",
        "As flores lilases gostam de ouvir histórias enquanto crescem."
      ]
    },
    {
      id: "bento",
      kind: "character",
      name: "Bento",
      role: "Guardião do Portão",
      x: 4.5,
      z: 10.2,
      outfit: "#72779a",
      hair: "#514050",
      accent: "#e5c27b",
      hat: true,
      dialogues: [
        "Sou Bento, guardião do portão e colecionador de histórias de viagem.",
        "Se precisar de ajuda para encontrar um lugar, é só perguntar!"
      ]
    }
  ];

  const landingScreen = document.querySelector("#landing-screen");
  const welcomeScreen = document.querySelector("#welcome-screen");
  const labScreen = document.querySelector("#lab-screen");
  const gameScreen = document.querySelector("#game-screen");
  const gameTitle = document.querySelector("#game-title");
  const gameViewport = document.querySelector("#game-viewport");
  const gameError = document.querySelector("#game-error");
  const playerHudName = document.querySelector("#player-hud-name");
  const playerHudHouse = document.querySelector("#player-hud-house");
  const playerHudEmblem = document.querySelector("#player-hud-emblem");
  const playerHud = document.querySelector("#player-hud");
  const gameButton = document.querySelector("#game-button");
  const backButton = document.querySelector("#back-to-home");
  const exploreButton = document.querySelector("#explore-academy-button");
  const labMenuButton = document.querySelector("#back-to-home-from-lab");
  const prompt = document.querySelector("#interaction-prompt");
  const dialogPanel = document.querySelector("#game-dialog");
  const dialogName = document.querySelector("#dialog-name");
  const dialogRole = document.querySelector("#dialog-role");
  const dialogText = document.querySelector("#dialog-text");
  const dialogNext = document.querySelector("#dialog-next");
  const interactButton = document.querySelector("#interact-button");
  const keys = new Set();
  const touchKeys = new Map();
  const pointers = new Map();
  const sceneState = {
    player: {
      name: "Aprendiz",
      x: 0,
      z: 8,
      vx: 0,
      vz: 0,
      emblem: "",
      outfit: "#df75ac",
      hair: "#754765",
      accent: "#f7d58b"
    },
    landmarks: landmarks,
    characters: characters,
    nearbyId: undefined,
    selectedId: undefined,
    moveTarget: undefined,
    zoom: 1
  };
  const obstacles = landmarks
    .filter((landmark) => landmark.collisionRadius)
    .map((landmark) => ({
      x: landmark.x,
      z: landmark.z,
      radius: landmark.collisionRadius
    }))
    .concat(characters.map((character) => ({
      x: character.x,
      z: character.z,
      radius: 0.52
    })))
    .concat([
      { x: -2.8, z: 12.5, radius: 0.58 },
      { x: 2.8, z: 12.5, radius: 0.58 }
    ]);

  let canvas;
  let context;
  let active = false;
  let frameId;
  let previousFrameTime = 0;
  let hitTargets = [];
  let nearbyTarget;
  let conversation;
  let promptText = "";
  let pinchDistance;
  let suppressClick = false;
  let promptOverride = "";
  let promptOverrideUntil = 0;

  function showError(message) {
    gameError.textContent = message;
    gameError.hidden = false;
  }

  function resizeScene() {
    if (!canvas || gameScreen.hidden) {
      return;
    }

    const bounds = gameViewport.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const canvasWidth = Math.round(bounds.width * pixelRatio);
    const canvasHeight = Math.round(bounds.height * pixelRatio);
    if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    }
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    hitTargets = window.drawAcademyScene(context, bounds.width, bounds.height, sceneState);
  }

  function getInteractiveById(id) {
    return landmarks.concat(characters).find((item) => item.id === id);
  }

  function distanceBetween(a, b) {
    const x = a.x - b.x;
    const z = a.z - b.z;
    return Math.sqrt(x * x + z * z);
  }

  function canOccupy(x, z, radius) {
    if (x < -MAP_LIMIT + radius || x > MAP_LIMIT - radius ||
      z < -MAP_LIMIT + radius || z > MAP_LIMIT - radius) {
      return false;
    }

    return !obstacles.some((obstacle) => {
      const dx = x - obstacle.x;
      const dz = z - obstacle.z;
      const minimumDistance = radius + obstacle.radius;
      return dx * dx + dz * dz < minimumDistance * minimumDistance;
    });
  }

  function gridKey(x, z) {
    return x + "," + z;
  }

  function findPath(destination) {
    const start = {
      x: Math.round(sceneState.player.x),
      z: Math.round(sceneState.player.z)
    };
    const candidates = [];
    const targetX = Math.max(-12, Math.min(12, Math.round(destination.x)));
    const targetZ = Math.max(-12, Math.min(12, Math.round(destination.z)));

    for (let radius = 0; radius <= 4; radius += 1) {
      for (let dx = -radius; dx <= radius; dx += 1) {
        const dz = radius - Math.abs(dx);
        candidates.push({ x: targetX + dx, z: targetZ + dz });
        if (dz) {
          candidates.push({ x: targetX + dx, z: targetZ - dz });
        }
      }
      const available = candidates.filter((point) =>
        point.x >= -12 && point.x <= 12 &&
        point.z >= -12 && point.z <= 12 &&
        canOccupy(point.x, point.z, PLAYER_RADIUS)
      );
      if (available.length) {
        candidates.length = 0;
        candidates.push.apply(candidates, available);
        break;
      }
      candidates.length = 0;
    }

    if (!candidates.length) {
      return [];
    }

    candidates.sort((a, b) => distanceBetween(a, start) - distanceBetween(b, start));
    const goal = candidates[0];
    const startKey = gridKey(start.x, start.z);
    const goalKey = gridKey(goal.x, goal.z);
    const queue = [start];
    const visited = new Set([startKey]);
    const previous = new Map();
    const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    let found = startKey === goalKey;

    for (let index = 0; index < queue.length && !found; index += 1) {
      const point = queue[index];
      directions.forEach(function (direction) {
        const next = { x: point.x + direction[0], z: point.z + direction[1] };
        const nextKey = gridKey(next.x, next.z);
        if (visited.has(nextKey) || !canOccupy(next.x, next.z, PLAYER_RADIUS)) {
          return;
        }
        visited.add(nextKey);
        previous.set(nextKey, gridKey(point.x, point.z));
        queue.push(next);
        if (nextKey === goalKey) {
          found = true;
        }
      });
    }

    if (!found) {
      return [];
    }

    const path = [];
    let currentKey = goalKey;
    while (currentKey !== startKey) {
      const coordinates = currentKey.split(",").map(Number);
      path.unshift({ x: coordinates[0], z: coordinates[1] });
      currentKey = previous.get(currentKey);
    }
    return path;
  }

  function moveToward(target) {
    let destination = target.approach;
    if (!destination) {
      const dx = sceneState.player.x - target.x;
      const dz = sceneState.player.z - target.z;
      const distance = Math.sqrt(dx * dx + dz * dz) || 1;
      destination = {
        x: target.x + (dx / distance) * 1.45,
        z: target.z + (dz / distance) * 1.45
      };
    }

    const path = findPath(destination);
    if (!path.length) {
      sceneState.moveTarget = undefined;
      promptOverride = "Não encontrei um caminho livre até " + target.name + ".";
      promptOverrideUntil = Date.now() + 2600;
      updateNearbyTarget();
      return;
    }

    promptOverride = "";
    sceneState.moveTarget = path[path.length - 1];
    sceneState.path = path;
    sceneState.pathIndex = 0;
  }

  function setPrompt(message) {
    if (message === promptText) {
      return;
    }
    promptText = message;
    prompt.textContent = message;
  }

  function updateNearbyTarget() {
    nearbyTarget = undefined;
    let nearestDistance = INTERACTION_RANGE;
    const interactives = landmarks.filter((landmark) => landmark.interactive !== false).concat(characters);
    interactives.forEach(function (target) {
      const distance = distanceBetween(sceneState.player, target);
      if (distance <= nearestDistance) {
        nearbyTarget = target;
        nearestDistance = distance;
      }
    });

    sceneState.nearbyId = nearbyTarget ? nearbyTarget.id : undefined;
    if (conversation) {
      setPrompt("Conversa com " + getInteractiveById(conversation.targetId).name + " • E para continuar");
    } else if (promptOverride && Date.now() < promptOverrideUntil) {
      setPrompt(promptOverride);
    } else if (nearbyTarget) {
      const action = nearbyTarget.kind === "character" ? "Conversar com " : "Explorar ";
      setPrompt("E • " + action + nearbyTarget.name);
    } else if (sceneState.moveTarget && sceneState.selectedId) {
      const target = getInteractiveById(sceneState.selectedId);
      setPrompt("A caminho de " + target.name + "…");
    } else {
      setPrompt("WASD ou setas para caminhar • aproxime-se e pressione E");
    }
  }

  function render() {
    if (!canvas || gameScreen.hidden) {
      return;
    }

    const bounds = gameViewport.getBoundingClientRect();
    hitTargets = window.drawAcademyScene(context, bounds.width, bounds.height, sceneState);
  }

  function updateMovement(deltaTime) {
    let desiredX = 0;
    let desiredZ = 0;
    keys.forEach(function (key) {
      const direction = KEY_DIRECTIONS[key];
      if (direction) {
        desiredX += direction[0];
        desiredZ += direction[1];
      }
    });
    touchKeys.forEach(function (key) {
      const direction = KEY_DIRECTIONS[key];
      if (direction) {
        desiredX += direction[0];
        desiredZ += direction[1];
      }
    });

    if (desiredX || desiredZ) {
      const length = Math.sqrt(desiredX * desiredX + desiredZ * desiredZ);
      desiredX = desiredX / length;
      desiredZ = desiredZ / length;
      sceneState.moveTarget = undefined;
      sceneState.path = [];
    } else if (sceneState.path && sceneState.pathIndex < sceneState.path.length) {
      const waypoint = sceneState.path[sceneState.pathIndex];
      const dx = waypoint.x - sceneState.player.x;
      const dz = waypoint.z - sceneState.player.z;
      const distance = Math.sqrt(dx * dx + dz * dz);
      if (distance < 0.16) {
        sceneState.pathIndex += 1;
        if (sceneState.pathIndex >= sceneState.path.length) {
          sceneState.moveTarget = undefined;
        }
      } else {
        desiredX = dx / distance;
        desiredZ = dz / distance;
      }
    }

    const targetVelocityX = desiredX * PLAYER_SPEED;
    const targetVelocityZ = desiredZ * PLAYER_SPEED;
    const smoothing = 1 - Math.exp(-18 * deltaTime);
    sceneState.player.vx += (targetVelocityX - sceneState.player.vx) * smoothing;
    sceneState.player.vz += (targetVelocityZ - sceneState.player.vz) * smoothing;

    const stepX = sceneState.player.vx * deltaTime;
    const stepZ = sceneState.player.vz * deltaTime;
    if (canOccupy(sceneState.player.x + stepX, sceneState.player.z, PLAYER_RADIUS)) {
      sceneState.player.x += stepX;
    } else {
      sceneState.player.vx = 0;
    }
    if (canOccupy(sceneState.player.x, sceneState.player.z + stepZ, PLAYER_RADIUS)) {
      sceneState.player.z += stepZ;
    } else {
      sceneState.player.vz = 0;
    }
  }

  function updateFrame(timestamp) {
    if (!active) {
      return;
    }

    const deltaTime = Math.min(0.05, Math.max(0, (timestamp - previousFrameTime) / 1000));
    previousFrameTime = timestamp;
    if (!conversation) {
      updateMovement(deltaTime);
    }
    updateNearbyTarget();
    render();
    frameId = window.requestAnimationFrame(updateFrame);
  }

  function startScene() {
    active = true;
    previousFrameTime = performance.now();
    updateNearbyTarget();
    render();
    frameId = window.requestAnimationFrame(updateFrame);
  }

  function stopScene() {
    active = false;
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = undefined;
    }
    keys.clear();
    touchKeys.clear();
    pointers.clear();
    sceneState.player.vx = 0;
    sceneState.player.vz = 0;
    sceneState.path = [];
    sceneState.moveTarget = undefined;
    sceneState.nearbyId = undefined;
    conversation = undefined;
    promptOverride = "";
    dialogPanel.hidden = true;
  }

  function updateDialog() {
    const target = getInteractiveById(conversation.targetId);
    dialogName.textContent = target.name;
    dialogRole.textContent = target.role || "Lugar especial da Academia";
    dialogText.textContent = target.dialogues[conversation.lineIndex];
    dialogNext.textContent = conversation.lineIndex < target.dialogues.length - 1
      ? "Próxima fala (E)"
      : "Encerrar conversa (E)";
  }

  function openConversation(target) {
    conversation = { targetId: target.id, lineIndex: 0 };
    sceneState.selectedId = target.id;
    sceneState.path = [];
    sceneState.moveTarget = undefined;
    keys.clear();
    touchKeys.clear();
    dialogPanel.hidden = false;
    updateDialog();
    dialogNext.focus();
  }

  function closeConversation() {
    conversation = undefined;
    dialogPanel.hidden = true;
    if (canvas) {
      canvas.focus();
    }
  }

  function advanceConversation() {
    if (!conversation) {
      return;
    }

    const target = getInteractiveById(conversation.targetId);
    if (conversation.lineIndex < target.dialogues.length - 1) {
      conversation.lineIndex += 1;
      updateDialog();
    } else {
      closeConversation();
    }
  }

  function interact() {
    if (conversation) {
      advanceConversation();
    } else if (nearbyTarget) {
      openConversation(nearbyTarget);
    }
  }

  function handleCanvasClick(event) {
    if (suppressClick) {
      suppressClick = false;
      return;
    }

    const x = event.offsetX;
    const y = event.offsetY;
    const target = hitTargets
      .map((hit) => ({
        hit: hit,
        distance: Math.sqrt((x - hit.x) ** 2 + (y - hit.y) ** 2)
      }))
      .filter((item) => item.distance <= item.hit.radius)
      .sort((a, b) => a.distance - b.distance)[0];

    if (!target) {
      return;
    }

    const selected = getInteractiveById(target.hit.id);
    sceneState.selectedId = selected.id;
    if (distanceBetween(sceneState.player, selected) <= INTERACTION_RANGE) {
      openConversation(selected);
    } else {
      moveToward(selected);
      render();
    }
  }

  function updatePinchDistance() {
    const touches = Array.from(pointers.values()).filter((pointer) => pointer.type === "touch");
    if (touches.length < 2) {
      pinchDistance = undefined;
      return;
    }
    const dx = touches[0].x - touches[1].x;
    const dy = touches[0].y - touches[1].y;
    pinchDistance = Math.sqrt(dx * dx + dy * dy);
  }

  function handlePointerDown(event) {
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType });
    updatePinchDistance();
  }

  function handlePointerMove(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) {
      return;
    }

    if (Math.abs(event.clientX - pointer.x) + Math.abs(event.clientY - pointer.y) > 8) {
      suppressClick = true;
    }
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType });
    const touches = Array.from(pointers.values()).filter((item) => item.type === "touch");
    if (touches.length >= 2) {
      const dx = touches[0].x - touches[1].x;
      const dy = touches[0].y - touches[1].y;
      const nextDistance = Math.sqrt(dx * dx + dy * dy);
      if (pinchDistance && nextDistance > 0) {
        sceneState.zoom = Math.max(0.78, Math.min(1.35, sceneState.zoom * (nextDistance / pinchDistance)));
        render();
      }
      pinchDistance = nextDistance;
    }
  }

  function handlePointerUp(event) {
    pointers.delete(event.pointerId);
    updatePinchDistance();
    window.setTimeout(function () {
      suppressClick = false;
    }, 0);
  }

  function handleWheel(event) {
    event.preventDefault();
    sceneState.zoom = Math.max(0.78, Math.min(1.35, sceneState.zoom * Math.exp(-event.deltaY * 0.001)));
    render();
  }

  function handleKeyDown(event) {
    if (gameScreen.hidden) {
      return;
    }

    const key = event.key.toLowerCase();
    if (key === "escape" && conversation) {
      event.preventDefault();
      closeConversation();
      return;
    }
    if (key === "e") {
      event.preventDefault();
      interact();
      return;
    }
    if (KEY_DIRECTIONS[key] && !conversation) {
      event.preventDefault();
      keys.add(key);
    }
  }

  function handleKeyUp(event) {
    keys.delete(event.key.toLowerCase());
  }

  function isBlockedTarget(target) {
    return target instanceof Element && target.matches("input, textarea, select");
  }

  function updateCanvasLabel() {
    if (!canvas) {
      return;
    }
    canvas.setAttribute(
      "aria-label",
      "Pátio isométrico. " + sceneState.player.name + ", da casa " + (sceneState.player.house || "Estrela") +
        ". Use W, A, S, D ou as setas para caminhar e E para interagir."
    );
  }

  function applyPlayerProfile() {
    const nameInput = document.querySelector("#player-name");
    const selectedHouse = document.querySelector('input[name="house"]:checked');
    let house = selectedHouse ? selectedHouse.value : "";
    if (!house) {
      try {
        house = window.localStorage.getItem("escolaDeMagiaCasa") || "";
      } catch (error) {
        console.warn("Não foi possível ler a casa salva no navegador.", error);
      }
    }

    const appearances = {
      "Fênix": { outfit: "#d85f8f", hair: "#70435f", accent: "#ffc05b", emblem: "🔥" },
      "Dragão": { outfit: "#4e9981", hair: "#503744", accent: "#f0ca63", emblem: "🐉" },
      "Estrela": { outfit: "#8266bb", hair: "#70435f", accent: "#ffe17d", emblem: "✨" },
      "Lua": { outfit: "#596ba7", hair: "#563e66", accent: "#e6d9ff", emblem: "🌙" }
    };
    const appearance = appearances[house] || appearances["Estrela"];
    sceneState.player.house = appearances[house] ? house : "Estrela";
    sceneState.player.name = nameInput.value.trim() || "Aprendiz";
    sceneState.player.outfit = appearance.outfit;
    sceneState.player.hair = appearance.hair;
    sceneState.player.accent = appearance.accent;
    sceneState.player.emblem = appearance.emblem;
    playerHudName.textContent = sceneState.player.name;
    playerHudHouse.textContent = "Casa " + sceneState.player.house;
    playerHudEmblem.textContent = appearance.emblem;
    playerHud.style.setProperty("--house-color", appearance.outfit);
    playerHud.style.setProperty("--house-accent", appearance.accent);
    updateCanvasLabel();
  }

  function initializeScene() {
    if (canvas) {
      return true;
    }
    if (typeof window.drawAcademyScene !== "function") {
      console.error("A função de desenho do cenário não foi carregada.");
      showError("Não foi possível carregar o cenário da Academia. Recarregue a página e tente novamente.");
      return false;
    }

    canvas = document.createElement("canvas");
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Pátio isométrico. Use W, A, S, D ou as setas para caminhar. Pressione E para interagir.");
    canvas.addEventListener("click", handleCanvasClick);
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    gameViewport.appendChild(canvas);
    context = canvas.getContext("2d");

    if (!context) {
      canvas.remove();
      canvas = undefined;
      showError("Não foi possível desenhar o cenário neste navegador.");
      return false;
    }

    updateCanvasLabel();
    gameError.hidden = true;
    return true;
  }

  document.querySelectorAll(".touch-move").forEach(function (button) {
    button.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      const key = button.dataset.key;
      touchKeys.set(event.pointerId, key);
      button.setPointerCapture(event.pointerId);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (eventName) {
      button.addEventListener(eventName, function (event) {
        touchKeys.delete(event.pointerId);
      });
    });
  });

  interactButton.addEventListener("click", interact);
  dialogNext.addEventListener("click", advanceConversation);
  window.addEventListener("keydown", function (event) {
    if (!isBlockedTarget(event.target)) {
      handleKeyDown(event);
    }
  });
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", function () {
    keys.clear();
    touchKeys.clear();
    pointers.clear();
  });
  window.addEventListener("resize", resizeScene);

  function openAcademyScene() {
    window.transitionAcademyScreens(
      [landingScreen, welcomeScreen, labScreen],
      gameScreen,
      gameTitle,
      function () {
        applyPlayerProfile();
        if (initializeScene()) {
          resizeScene();
          startScene();
        }
      }
    );
  }

  function returnToMainMenu() {
    stopScene();
    window.transitionAcademyScreens(
      [gameScreen, labScreen, welcomeScreen],
      landingScreen,
      gameButton
    );
  }

  gameButton.addEventListener("click", openAcademyScene);
  exploreButton.addEventListener("click", openAcademyScene);
  backButton.addEventListener("click", returnToMainMenu);
  labMenuButton.addEventListener("click", returnToMainMenu);
})();
