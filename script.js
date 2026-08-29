document.addEventListener("DOMContentLoaded", () => {
  // Crear la consola flotante de dados si no existe
  if (!document.getElementById("dice-console")) {
    const diceConsole = document.createElement("div");
    diceConsole.id = "dice-console";
    diceConsole.innerHTML = `
      <div class="console-header">🎲 Registro de Tiradas</div>
      <div id="console-output">Haz clic en un atributo para lanzar un D20...</div>
    `;
    document.body.appendChild(diceConsole);
  }

  const attrCards = document.querySelectorAll(".attr-card");
  const output = document.getElementById("console-output");

  attrCards.forEach(card => {
    card.addEventListener("click", () => {
      const attrName = card.dataset.attr || card.querySelector(".attr-label").textContent;
      const modText = card.dataset.mod || "+0";
      const modifier = parseInt(modText, 10);

      output.style.opacity = "0.4";
      output.textContent = "Lanzando D20...";

      setTimeout(() => {
        const d20Roll = Math.floor(Math.random() * 20) + 1;
        const total = d20Roll + modifier;
        
        let resultHtml = `<strong>${attrName}</strong>: Sacaste <strong>${d20Roll}</strong> `;
        resultHtml += `(${modifier >= 0 ? "+" : ""}${modifier}) = <span class="roll-total">${total}</span>`;

        if (d20Roll === 20) {
          resultHtml += '<br><span class="crit-success">¡ÉXITO CRÍTICO! 🎯</span>';
        } else if (d20Roll === 1) {
          resultHtml += '<br><span class="crit-failure">¡PIFIA CRÍTICA! 💀</span>';
        }

        output.innerHTML = resultHtml;
        output.style.opacity = "1";
      }, 200);
    });
  });
});