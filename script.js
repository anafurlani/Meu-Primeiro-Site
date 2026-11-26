// ==========================================
// ALTERNÂNCIA ENTRE MODO PADRÃO E INFANTIL
// ==========================================

const botaoModo = document.getElementById("alternar-modo");

if (botaoModo) {

    const textosPadrao = document.querySelectorAll('[data-modo="padrao"]');
    const textosInfantis = document.querySelectorAll('[data-modo="infantil"]');

    let modoInfantilAtivo = false;

    botaoModo.addEventListener("click", function () {

        modoInfantilAtivo = !modoInfantilAtivo;

        // Alterna os textos
        textosPadrao.forEach(function (texto) {
            texto.hidden = modoInfantilAtivo;
        });

        textosInfantis.forEach(function (texto) {
            texto.hidden = !modoInfantilAtivo;
        });

        // Alterna a aparência do modo infantil
        document.body.classList.toggle("modo-infantil", modoInfantilAtivo);

        // Atualiza o botão
        botaoModo.textContent = modoInfantilAtivo
            ? "Modo padrão"
            : "Modo infantil";

        botaoModo.setAttribute("aria-pressed", modoInfantilAtivo);

    });

}