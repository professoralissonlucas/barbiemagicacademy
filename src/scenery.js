(function () {
  "use strict";

  const MAP_LIMIT = 14;

  function drawAcademyScene(context, width, height, state) {
    const scale = Math.min(width / 33, height / 24) * (state.zoom || 1);
    const cameraX = state.player.x;
    const cameraZ = state.player.z - 2.5;
    const objects = [];

    function project(x, z, elevation) {
      const relativeX = x - cameraX;
      const relativeZ = z - cameraZ;
      return {
        x: width / 2 + (relativeX - relativeZ) * scale,
        y: height * 0.49 + (relativeX + relativeZ) * scale * 0.5 - (elevation || 0) * scale
      };
    }

    function polygon(points, color, stroke) {
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (let index = 1; index < points.length; index += 1) {
        context.lineTo(points[index].x, points[index].y);
      }
      context.closePath();
      context.fillStyle = color;
      context.fill();
      if (stroke) {
        context.strokeStyle = stroke;
        context.lineWidth = 1;
        context.stroke();
      }
    }

    function groundPolygon(points, color, stroke) {
      polygon(points.map((point) => project(point[0], point[1], point[2] || 0)), color, stroke);
    }

    function addObject(x, z, draw) {
      objects.push({ depth: x + z, draw: draw });
    }

    function drawBox(x, z, boxWidth, boxDepth, boxHeight, colors) {
      const left = x - boxWidth / 2;
      const right = x + boxWidth / 2;
      const back = z - boxDepth / 2;
      const front = z + boxDepth / 2;
      const top = [
        project(left, back, boxHeight),
        project(right, back, boxHeight),
        project(right, front, boxHeight),
        project(left, front, boxHeight)
      ];
      const base = [
        project(left, back, 0),
        project(right, back, 0),
        project(right, front, 0),
        project(left, front, 0)
      ];
      polygon([base[1], base[2], top[2], top[1]], colors.side || "#c7639c");
      polygon([base[2], base[3], top[3], top[2]], colors.front || "#df83b4");
      polygon(top, colors.top || "#f6c6df", "rgba(255,255,255,0.35)");
    }

    function drawPyramid(x, z, boxWidth, boxDepth, baseHeight, peakHeight, color) {
      const left = x - boxWidth / 2;
      const right = x + boxWidth / 2;
      const back = z - boxDepth / 2;
      const front = z + boxDepth / 2;
      const corners = [
        project(left, back, baseHeight),
        project(right, back, baseHeight),
        project(right, front, baseHeight),
        project(left, front, baseHeight)
      ];
      const peak = project(x, z, peakHeight);
      polygon([corners[0], corners[1], peak], "#a96ab8");
      polygon([corners[1], corners[2], peak], color);
      polygon([corners[2], corners[3], peak], "#d18bcc");
      polygon([corners[3], corners[0], peak], "#ba78c2");
    }

    function drawTree(tree) {
      const base = project(tree.x, tree.z, 0);
      const trunkHeight = 1.15 * scale;
      context.fillStyle = "#986b72";
      context.fillRect(base.x - scale * 0.13, base.y - trunkHeight, scale * 0.26, trunkHeight);
      context.beginPath();
      context.ellipse(base.x, base.y - scale * 1.55, scale * 0.7, scale * 0.62, 0, 0, Math.PI * 2);
      context.fillStyle = tree.color;
      context.fill();
      context.beginPath();
      context.ellipse(base.x - scale * 0.42, base.y - scale * 1.4, scale * 0.42, scale * 0.4, 0, 0, Math.PI * 2);
      context.ellipse(base.x + scale * 0.4, base.y - scale * 1.45, scale * 0.42, scale * 0.4, 0, 0, Math.PI * 2);
      context.fill();
    }

    function drawFlower(x, z, color) {
      const base = project(x, z, 0);
      context.strokeStyle = "#6d9d79";
      context.lineWidth = Math.max(1, scale * 0.06);
      context.beginPath();
      context.moveTo(base.x, base.y);
      context.lineTo(base.x, base.y - scale * 0.42);
      context.stroke();
      context.beginPath();
      context.arc(base.x, base.y - scale * 0.48, Math.max(2, scale * 0.12), 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
    }

    function drawCharacter(character, isPlayer) {
      const base = project(character.x, character.z, 0);
      const size = scale;
      context.beginPath();
      context.ellipse(base.x, base.y + size * 0.04, size * 0.48, size * 0.2, 0, 0, Math.PI * 2);
      context.fillStyle = "rgba(62, 39, 67, 0.2)";
      context.fill();

      context.beginPath();
      context.moveTo(base.x - size * 0.3, base.y - size * 0.9);
      context.lineTo(base.x + size * 0.3, base.y - size * 0.9);
      context.lineTo(base.x + size * 0.46, base.y - size * 0.08);
      context.lineTo(base.x, base.y + size * 0.05);
      context.lineTo(base.x - size * 0.46, base.y - size * 0.08);
      context.closePath();
      context.fillStyle = character.outfit;
      context.fill();
      context.strokeStyle = "rgba(255,255,255,0.7)";
      context.lineWidth = Math.max(1, size * 0.06);
      context.stroke();

      context.beginPath();
      context.ellipse(base.x, base.y - size * 1.1, size * 0.35, size * 0.25, 0, Math.PI, Math.PI * 2);
      context.fillStyle = character.hair;
      context.fill();
      context.beginPath();
      context.arc(base.x, base.y - size * 1.12, size * 0.26, 0, Math.PI * 2);
      context.fillStyle = "#f4cba9";
      context.fill();
      context.beginPath();
      context.arc(base.x, base.y - size * 1.12, size * 0.29, Math.PI, Math.PI * 2);
      context.fillStyle = character.hair;
      context.fill();

      if (character.hat) {
        context.fillStyle = character.accent;
        context.fillRect(base.x - size * 0.34, base.y - size * 1.47, size * 0.68, size * 0.1);
        context.beginPath();
        context.moveTo(base.x - size * 0.22, base.y - size * 1.44);
        context.lineTo(base.x, base.y - size * 1.78);
        context.lineTo(base.x + size * 0.22, base.y - size * 1.44);
        context.closePath();
        context.fill();
      } else {
        context.fillStyle = character.accent;
        context.beginPath();
        context.arc(base.x + size * 0.22, base.y - size * 1.35, size * 0.09, 0, Math.PI * 2);
        context.fill();
      }

      const label = character.name || (isPlayer ? "Aprendiz" : "");
      context.font = "600 " + Math.max(10, Math.round(size * 0.48)) + "px Segoe UI, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      const labelWidth = Math.min(170, context.measureText(label).width + 12);
      const labelY = base.y - size * 1.9;
      context.fillStyle = isPlayer ? "rgba(255, 247, 251, 0.96)" : "rgba(255, 253, 253, 0.92)";
      context.fillRect(base.x - labelWidth / 2, labelY - size * 0.27, labelWidth, size * 0.54);
      context.fillStyle = "#67487d";
      context.fillText(label, base.x, labelY, labelWidth - 8);
      if (isPlayer && character.emblem) {
        context.font = Math.max(8, Math.round(size * 0.58)) + "px Segoe UI Emoji, sans-serif";
        context.fillText(character.emblem, base.x, base.y - size * 0.48);
      }
    }

    function drawLandmark(landmark) {
      const x = landmark.x;
      const z = landmark.z;

      if (landmark.kind === "castle") {
        drawBox(x, z, 8, 5, 4.2, { side: "#d774a6", front: "#f0a8cb", top: "#ffe0ef" });
        drawPyramid(x, z, 9, 6, 4.2, 7.2, "#c78bcc");
        [-2.8, 2.8].forEach(function (offset) {
          drawBox(x + offset, z - 0.4, 1.7, 1.7, 5.4, { side: "#d267a2", front: "#ed91bd", top: "#ffe2ef" });
          drawPyramid(x + offset, z - 0.4, 2.2, 2.2, 5.4, 7.5, "#a96ab8");
        });
        const door = project(x, z + 2.55, 1.45);
        context.fillStyle = "#81518b";
        context.beginPath();
        context.arc(door.x, door.y, scale * 0.34, Math.PI, Math.PI * 2);
        context.fillRect(door.x - scale * 0.34, door.y, scale * 0.68, scale * 0.65);
        context.fill();
        return;
      }

      if (landmark.kind === "fountain") {
        const base = project(x, z, 0);
        context.beginPath();
        context.ellipse(base.x, base.y, scale * 1.4, scale * 0.72, 0, 0, Math.PI * 2);
        context.fillStyle = "#bd83c7";
        context.fill();
        context.beginPath();
        context.ellipse(base.x, base.y - scale * 0.25, scale * 1.2, scale * 0.6, 0, 0, Math.PI * 2);
        context.fillStyle = "#fff0f8";
        context.fill();
        context.beginPath();
        context.ellipse(base.x, base.y - scale * 0.35, scale * 0.92, scale * 0.42, 0, 0, Math.PI * 2);
        context.fillStyle = "#8cd9e5";
        context.fill();
        context.fillStyle = "#dfbd74";
        context.fillRect(base.x - scale * 0.14, base.y - scale * 1.15, scale * 0.28, scale * 0.75);
        context.beginPath();
        context.ellipse(base.x, base.y - scale * 1.13, scale * 0.42, scale * 0.18, 0, 0, Math.PI * 2);
        context.fillStyle = "#ed83b7";
        context.fill();
        context.fillStyle = "#8cd9e5";
        context.beginPath();
        context.moveTo(base.x, base.y - scale * 1.72);
        context.lineTo(base.x + scale * 0.23, base.y - scale * 1.25);
        context.lineTo(base.x, base.y - scale * 1.1);
        context.lineTo(base.x - scale * 0.23, base.y - scale * 1.25);
        context.closePath();
        context.fill();
        return;
      }

      if (landmark.kind === "garden") {
        drawBox(x, z, 4.3, 3.2, 0.38, { side: "#b388a6", front: "#c5a6c8", top: "#94aa83" });
        [
          [-1.25, -0.75, "#f28fbe"], [0, -0.7, "#fff4fb"], [1.15, -0.6, "#c5a0e3"],
          [-0.8, 0.65, "#c5a0e3"], [0.65, 0.75, "#f28fbe"]
        ].forEach(function (flower) {
          drawFlower(x + flower[0], z + flower[1], flower[2]);
        });
        return;
      }

      if (landmark.kind === "gate") {
        [-2.8, 2.8].forEach(function (offset) {
          drawBox(x + offset, z, 0.8, 0.8, 3.2, { side: "#d774a6", front: "#f0a8cb", top: "#ffe0ef" });
          const cap = project(x + offset, z, 3.7);
          context.fillStyle = "#dfbd74";
          context.beginPath();
          context.arc(cap.x, cap.y, scale * 0.2, 0, Math.PI * 2);
          context.fill();
        });
        const left = project(x - 2.8, z, 3.15);
        const right = project(x + 2.8, z, 3.15);
        context.strokeStyle = "#dfbd74";
        context.lineWidth = Math.max(2, scale * 0.11);
        context.beginPath();
        context.moveTo(left.x, left.y);
        context.lineTo(right.x, right.y);
        context.stroke();
        return;
      }

      if (landmark.kind === "tree") {
        drawTree(landmark);
      }
    }

    function drawMarker(target, active) {
      const point = project(target.x, target.z, target.markerHeight || 2.2);
      const size = Math.max(6, scale * 0.32);
      context.beginPath();
      context.moveTo(point.x, point.y - size);
      context.lineTo(point.x + size, point.y);
      context.lineTo(point.x, point.y + size);
      context.lineTo(point.x - size, point.y);
      context.closePath();
      context.fillStyle = active ? "#df3b91" : "rgba(255,255,255,0.94)";
      context.fill();
      context.strokeStyle = "#fff";
      context.lineWidth = 2;
      context.stroke();
      context.font = "bold " + Math.max(9, Math.round(size * 1.1)) + "px Segoe UI, sans-serif";
      context.fillStyle = active ? "#fff" : "#67487d";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(active ? "E" : "✧", point.x, point.y);
    }

    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#8d9be0");
    sky.addColorStop(0.48, "#d5b9e8");
    sky.addColorStop(1, "#fff1df");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    const map = [
      project(0, -MAP_LIMIT, 0),
      project(MAP_LIMIT, 0, 0),
      project(0, MAP_LIMIT, 0),
      project(-MAP_LIMIT, 0, 0)
    ];
    polygon(map, "#a7bd98", "#f7e7d8");

    for (let x = -MAP_LIMIT; x < MAP_LIMIT; x += 2) {
      for (let z = -MAP_LIMIT; z < MAP_LIMIT; z += 2) {
        const centerX = x + 1;
        const centerZ = z + 1;
        const isPath =
          (Math.abs(centerX) < 1.2 && centerZ >= -12 && centerZ <= 14) ||
          (Math.abs(centerZ) < 1.2 && Math.abs(centerX) <= 8);
        const tileColor = isPath
          ? ((x + z) % 4 === 0 ? "#fff8f1" : "#eadced")
          : ((x * 3 + z * 5) % 4 === 0 ? "#b4c6a3" : "#a9bd99");
        groundPolygon(
          [[x, z, 0.01], [x + 2, z, 0.01], [x + 2, z + 2, 0.01], [x, z + 2, 0.01]],
          tileColor,
          "rgba(255,255,255,0.12)"
        );
      }
    }

    for (let index = 0; index < 24; index += 1) {
      const x = ((index * 17) % 25) - 12;
      const z = ((index * 11) % 25) - 12;
      const point = project(x, z, 4.2);
      context.fillStyle = "rgba(255,250,220,0.75)";
      context.beginPath();
      context.arc(point.x, point.y, Math.max(1, scale * 0.045), 0, Math.PI * 2);
      context.fill();
    }

    state.landmarks.forEach(function (landmark) {
      addObject(landmark.x, landmark.z, function () {
        drawLandmark(landmark);
      });
    });
    state.characters.forEach(function (character) {
      addObject(character.x, character.z, function () {
        drawCharacter(character, false);
      });
    });
    addObject(state.player.x, state.player.z, function () {
      drawCharacter(state.player, true);
    });

    objects.sort(function (a, b) {
      return a.depth - b.depth;
    });
    objects.forEach(function (object) {
      object.draw();
    });

    const targets = state.landmarks.concat(state.characters);
    targets.forEach(function (target) {
      if (target.id === state.nearbyId || target.id === state.selectedId) {
        drawMarker(target, target.id === state.nearbyId);
      }
    });

    if (state.moveTarget) {
      const point = project(state.moveTarget.x, state.moveTarget.z, 0.1);
      context.beginPath();
      context.arc(point.x, point.y, Math.max(4, scale * 0.22), 0, Math.PI * 2);
      context.strokeStyle = "#fff";
      context.lineWidth = 2;
      context.stroke();
      context.beginPath();
      context.arc(point.x, point.y, Math.max(2, scale * 0.12), 0, Math.PI * 2);
      context.fillStyle = "#df3b91";
      context.fill();
    }

    return targets.map(function (target) {
      const point = project(target.x, target.z, target.markerHeight || (target.kind === "character" ? 1.5 : 1.2));
      return {
        id: target.id,
        x: point.x,
        y: point.y,
        radius: Math.max(18, scale * (target.kind === "character" ? 1.15 : 1.65))
      };
    });
  }

  window.drawAcademyScene = drawAcademyScene;
})();
