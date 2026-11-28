
// ==================================================
// OCEANO 14 | JAVASCRIPT
// ==================================================


// ==================================================
// 1. NAVEGAÇÃO COM ROLAGEM SUAVE
// ==================================================

function mostrarPagina(id) {

    const secao = document.getElementById(id);

    if (secao) {

        secao.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// ==================================================
// 2. ALTERNAR ENTRE MODO PADRÃO E MODO INFANTIL
// ==================================================

document.addEventListener("DOMContentLoaded", function() {

    const botaoModo = document.getElementById("alternar-modo");

    if (botaoModo) {

        const textosPadrao = document.querySelectorAll('[data-modo="padrao"]');
        const textosInfantis = document.querySelectorAll('[data-modo="infantil"]');

        let modoInfantilAtivo = false;

        botaoModo.addEventListener("click", function() {

            modoInfantilAtivo = !modoInfantilAtivo;

            textosPadrao.forEach(function(elemento) {
                elemento.hidden = modoInfantilAtivo;
            });

            textosInfantis.forEach(function(elemento) {
                elemento.hidden = !modoInfantilAtivo;
            });

            document.body.classList.toggle("modo-infantil", modoInfantilAtivo);

            botaoModo.textContent = modoInfantilAtivo
                ? "Modo padrão"
                : "Modo infantil";

            botaoModo.setAttribute("aria-pressed", modoInfantilAtivo);

        });

    }


    // ==================================================
    // 3. ALTERNAR ENTRE MODO CLARO E MODO ESCURO
    // ==================================================

    const btnTema = document.getElementById("btnTema");

    if (btnTema) {

        btnTema.addEventListener("click", function() {

            document.body.classList.toggle("modo-claro");

            const modoClaro = document.body.classList.contains("modo-claro");

            if (modoClaro) {

                btnTema.textContent = "🌙";
                btnTema.setAttribute("aria-label", "Ativar modo escuro");

            } else {

                btnTema.textContent = "☀️";
                btnTema.setAttribute("aria-label", "Ativar modo claro");

            }

        });

    }

});


// ==================================================
// 4. GERAR PLANO DE AÇÃO
// ==================================================



function gerarPlano() {

    const selecionadas = document.querySelectorAll('input[name="acao"]:checked');
    const resultado = document.getElementById("resultado-plano");

    if (!resultado) return;

    if (selecionadas.length === 0) {
        resultado.innerHTML = `
            <h3>Vamos começar?</h3>
            <p>Escolha pelo menos uma atitude para construir seu plano de compromisso com os oceanos.</p>
        `;
        return;
    }

    const acoes = {

        plastico: {
            titulo: "Reduzir o uso de plásticos",
            explicacao: "O descarte incorreto de plásticos pode levar esses resíduos até rios e oceanos, prejudicando os ecossistemas e os animais marinhos.",
            pratica: "Utilize garrafas reutilizáveis, sacolas retornáveis e evite produtos com excesso de embalagens."
        },

        reciclagem: {
            titulo: "Separar materiais para reciclagem",
            explicacao: "A separação correta dos resíduos facilita o reaproveitamento dos materiais e diminui a quantidade de lixo descartado no ambiente.",
            pratica: "Separe papel, plástico, vidro e metal do lixo comum e procure pontos de coleta seletiva."
        },

        lixo: {
            titulo: "Descartar o lixo corretamente",
            explicacao: "Resíduos jogados nas ruas podem ser levados pela chuva até rios e, posteriormente, alcançar os oceanos.",
            pratica: "Utilize as lixeiras e nunca descarte resíduos em ruas, terrenos, rios ou praias."
        },

        agua: {
            titulo: "Economizar água",
            explicacao: "O uso consciente da água contribui para a preservação dos recursos naturais e dos ecossistemas.",
            pratica: "Feche a torneira ao escovar os dentes e evite desperdícios durante as atividades diárias."
        },

        conscientizacao: {
            titulo: "Conscientizar outras pessoas",
            explicacao: "Compartilhar informações ajuda mais pessoas a compreenderem os problemas ambientais e a importância de proteger os oceanos.",
            pratica: "Converse com familiares e amigos e compartilhe informações sobre a preservação da vida marinha."
        }

    };

    let conteudo = `
        <h3>Meu plano de ação</h3>
        <p>Estas são as atitudes que escolhi colocar em prática para contribuir com a preservação dos oceanos:</p>
        <div class="acoes-geradas">
    `;

    selecionadas.forEach(function(acao, indice) {

        const item = acoes[acao.value];

        if (!item) return;

        conteudo += `
            <article class="acao-gerada">
                <h4>${indice + 1}. ${item.titulo}</h4>
                <p>${item.explicacao}</p>
                <p><strong>Na prática:</strong> ${item.pratica}</p>
            </article>
        `;

    });

    conteudo += `
        </div>

        <div class="mensagem-final-plano">
            <h4>Pequenas atitudes, grandes mudanças!</h4>
            <p>Não é necessário transformar tudo de uma vez. Comece pelas ações escolhidas, mantenha esses hábitos e incentive outras pessoas a fazerem o mesmo. Cada atitude consciente contribui para um futuro mais sustentável!</p>
        </div>
    `;

    resultado.innerHTML = conteudo;

}




// ==================================================
// 5. QUIZ OCEANO 14
// ==================================================


// ==================================================
// QUIZ OCEANO 14
// ==================================================

function verificarResposta(resposta, pergunta) {

    const resultado = document.getElementById("resultado-" + pergunta);

    if (!resultado) return;

    const gabarito = {
        1: "b",
        2: "b",
        3: "c",
        4: "b",
        5: "c"
    };

    const explicacoes = {
        1: "A ODS 14 tem como objetivo conservar e utilizar de forma sustentável os oceanos, mares e recursos marinhos. Ela busca proteger a biodiversidade e garantir que esses ambientes continuem existindo para as próximas gerações.",

        2: "O plástico descartado incorretamente pode chegar aos rios e oceanos, prejudicando os animais e os ecossistemas. Reduzir o consumo de descartáveis e realizar o descarte correto são atitudes importantes para evitar esse problema.",

        3: "Os recifes de corais são fundamentais para a biodiversidade marinha. Eles oferecem abrigo, alimento e condições adequadas para a sobrevivência de diversas espécies, contribuindo para o equilíbrio dos oceanos.",

        4: "A pesca excessiva retira dos oceanos mais peixes do que as populações conseguem repor naturalmente. Isso pode reduzir a biodiversidade, prejudicar as cadeias alimentares e desequilibrar os ecossistemas marinhos.",

        5: "A preservação dos oceanos também depende das nossas escolhas. Reduzir o uso de plástico, descartar corretamente os resíduos e conscientizar outras pessoas são atitudes que ajudam a proteger a vida marinha."
    };

    if (resposta === gabarito[pergunta]) {

        resultado.innerHTML = `
            <p><strong>Parabéns! Você acertou! 🎉</strong></p>
            <p>${explicacoes[pergunta]}</p>
        `;

        resultado.style.color = "#38d6d0";

    } else {

        resultado.innerHTML = `
            <p><strong>Não foi dessa vez! Tente novamente.</strong></p>
            <p>Leia as alternativas com atenção e pense no que você aprendeu sobre a preservação dos oceanos.</p>
        `;

        resultado.style.color = "";
    }

}
