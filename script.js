/* =====================================
   LAGOACHAT
   script.js
=====================================*/

/*==============================
CALCULADORA
==============================*/

function calcularPasseio() {

    let adultos = Number(document.getElementById("adultos").value);
    let criancas = Number(document.getElementById("criancas").value);

    const valorAdulto = 25;
    const valorCrianca = 0;

    let total = adultos * valorAdulto;

    if (criancas >= 7) {
        total += criancas * 25;
    }

    document.getElementById("resultado").innerHTML =
        "💰 Valor Total: R$ " + total.toFixed(2);

}

/*==============================
CHATBOT
==============================*/

const mensagens = document.getElementById("mensagens");
const pergunta = document.getElementById("pergunta");

window.onload = function () {

    adicionarMensagem(
        "🤖 LagoaChat",
        "Olá! Seja bem-vindo à Lagoa Cristalina. 😊"
    );

    adicionarMensagem(
        "🤖 LagoaChat",
        `
        <h3>🌿 Menu de Opções</h3>
    
        <ul style="padding-left:20px; line-height:1.8;">
            <li>1️⃣ Horário de funcionamento</li>
            <li>2️⃣ Preço da entrada</li>
            <li>3️⃣ Localização</li>
            <li>4️⃣ Cardápio</li>
            <li>5️⃣ Trilha</li>
            <li>6️⃣ Rio Vermelho</li>
            <li>7️⃣ Regras</li>
            <li>8️⃣ Restaurante</li>
        </ul>
    
        <p><strong>💬 Digite o número da opção ou faça sua pergunta normalmente.</strong></p>
        `
    );
};

function enviar() {

    let texto = pergunta.value.trim();

    if (texto == "") return;

    adicionarMensagem("👤 Você", texto);

    responder(texto.toLowerCase());

    pergunta.value = "";

}

function adicionarMensagem(usuario, texto) {

    mensagens.innerHTML += `
    <div style="
    background:#f5f5f5;
    padding:12px;
    margin-bottom:12px;
    border-radius:10px;
    ">
    <strong>${usuario}</strong><br>
    ${texto}
    </div>
    `;

    mensagens.scrollTop = mensagens.scrollHeight;

}

/*==============================
IA
==============================*/

function responder(texto){

let resposta = "";


/* SAUDAÇÃO */

if(
texto.includes("oi") ||
texto.includes("olá") ||
texto.includes("ola") ||
texto.includes("bom dia") ||
texto.includes("boa tarde") ||
texto.includes("boa noite")
){

resposta =
"Olá! 😊 Seja bem-vindo à Lagoa Cristalina. Como posso ajudar?";

}


/* AJUDA */

else if(
texto.includes("ajuda")
){

resposta =
"Posso informar sobre horário, preço, localização, restaurante, cardápio, trilha, Rio Vermelho, regras, estacionamento, crianças, grupos, funcionamento e muito mais.";

}


/* FUNCIONAMENTO */

else if(
texto.includes("1")
){

resposta =
"🕗 A Lagoa Cristalina funciona de terça-feira a domingo, das 7h às 17h.";

}


/* PREÇO */

else if(
texto.includes("2")
){

resposta =
"💰 A entrada custa R$ 25,00 por pessoa. Crianças abaixo de 7 anos não pagam.";

}


/* LOCALIZAÇÃO */

else if(
texto.includes("3") 
){

resposta =
"📍 A Lagoa Cristalina fica em Presidente Figueiredo - AM, BR-174, Km 112.";

}


/* COMO CHEGAR */

else if(
texto.includes("como chegar")
){

resposta =
"🚗 Saindo de Manaus, siga pela BR-174 sentido Presidente Figueiredo até o Km 112.";

}

/*==========================================
CARDÁPIO
==========================================*/

else if (
    texto === "4" ||
    texto.includes("cardápio") ||
    texto.includes("cardapio")
){

    resposta = `
    <h3>🍽️ CARDÁPIO</h3>

    <ul>
        <li><strong>🐟 Tambaqui Assado</strong>
            <ul>
                <li>2 pessoas - R$ 100,00</li>
                <li>3 pessoas - R$ 130,00</li>
                <li>4 pessoas - R$ 160,00</li>
            </ul>
        </li>

        <li><strong>🐟 Tambaqui Especial</strong> - R$ 180,00</li>

        <li><strong>🐟 Tambaqui Frito</strong> - R$ 160,00</li>

        <li><strong>🐟 Tambaqui Escabeche</strong> - R$ 160,00</li>

        <li><strong>🦐 Tambaqui Escabeche com Camarão</strong> - R$ 185,00</li>

        <li><strong>🍲 Caldeirada de Tambaqui</strong> - R$ 160,00</li>

        <li><strong>🐠 Pirarucu Frito</strong> - R$ 120,00</li>
    </ul>
    `;

}
    
    
    /*==========================================
    RESTAURANTE
    ==========================================*/
    
    else if(
    texto.includes("8") 
    ){
    
    resposta =
    "🍽️ A Lagoa Cristalina possui restaurante com peixes regionais, carnes, galinha caipira e outras refeições típicas.";
    
    }
    
    
    /*==========================================
    ESTRUTURA
    ==========================================*/
    
    else if(
    texto.includes("estrutura") ||
    texto.includes("espaço") ||
    texto.includes("espaco")
    ){
    
    resposta =
    "🏞️ Nosso espaço conta com restaurante para aproximadamente 200 pessoas, banheiros, estacionamento, Lagoa Cristalina, Rio Vermelho e Rio Cristal.";
    
    }
    
    
    /*==========================================
    ESTACIONAMENTO
    ==========================================*/
    
    else if(
    texto.includes("estacionamento")
    ){
    
    resposta =
    "🚗 Sim! Possuímos estacionamento para visitantes.";
    
    }
    
    
    /*==========================================
    BANHEIRO
    ==========================================*/
    
    else if(
    texto.includes("banheiro") ||
    texto.includes("banheiros")
    ){
    
    resposta =
    "🚻 Sim! A Lagoa Cristalina possui banheiros para os visitantes.";
    
    }
    
    
    /*==========================================
    GUIA
    ==========================================*/
    
    else if(
    texto.includes("guia")
    ){
    
    resposta =
    "🧭 O guia não é obrigatório, mas pode tornar a visita ainda mais interessante.";
    
    }
    
    
    /*==========================================
    BANHO
    ==========================================*/
    
    else if(
    texto.includes("banho") ||
    texto.includes("nadar") ||
    texto.includes("mergulhar")
    ){
    
    resposta =
    "🌊 É permitido tomar banho e mergulhar na Lagoa Cristalina seguindo todas as orientações de segurança.";
    
    }
    
    
    /*==========================================
    REGRAS
    ==========================================*/
    
    else if(
    texto.includes("7")
    ){
    
    resposta =
    `📋 REGULAMENTO
    
    ✅ Permanência máxima de 20 minutos na Lagoa.
    
    ❌ Proibido pular na lagoa.
    ❌ Proibido fazer fogueiras.
    ❌ Proibido utilizar caixas de som.
    ❌ Proibido entrar com bebidas.
    ❌ Proibido entrar com alimentos.
    ❌ Proibido pescar.
    ❌ Proibido caçar.
    ❌ Não é permitida a entrada de cães.
    
    🌿 Preserve sempre a natureza.`;
    
    }
    
    
    /*==========================================
    FOTOS
    ==========================================*/
    
    else if(
    texto.includes("foto") ||
    texto.includes("fotos") ||
    texto.includes("vídeo") ||
    texto.includes("video")
    ){
    
    resposta =
    "📸 É permitido tirar fotos e gravar vídeos. O uso de drones é permitido apenas para guias autorizados.";
    
    }
    
    
    /*==========================================
    MELHOR ÉPOCA
    ==========================================*/
    
    else if(
    texto.includes("melhor época") ||
    texto.includes("melhor epoca") ||
    texto.includes("quando visitar")
    ){
    
    resposta =
    "☀️ A melhor época para visitar é durante a estação seca, quando a água fica mais cristalina.";
    
    }
    
    
    /*==========================================
    MOVIMENTO
    ==========================================*/
    
    else if(
    texto.includes("lotado") ||
    texto.includes("lotação") ||
    texto.includes("lotacao") ||
    texto.includes("cheio") ||
    texto.includes("movimento")
    ){
    
    resposta =
    "👨‍👩‍👧‍👦 Nos finais de semana e feriados o movimento é maior. Durante a semana o ambiente costuma ser mais tranquilo.";
    
    }
    
    
    /*==========================================
    CRIANÇAS
    ==========================================*/
    
    else if(
    texto.includes("criança") ||
    texto.includes("crianca") ||
    texto.includes("crianças") ||
    texto.includes("criancas")
    ){
    
    resposta =
    "👶 Crianças abaixo de 7 anos não pagam entrada. A partir de 7 anos é cobrado o valor normal.";
    
    }
    
    
    /*==========================================
    GRUPOS
    ==========================================*/
    
    else if(
    texto.includes("grupo") ||
    texto.includes("grupos") ||
    texto.includes("excursão") ||
    texto.includes("excursao")
    ){
    
    resposta =
    "🚌 Grupos e excursões possuem condições especiais. Consulte a administração para mais informações.";
    
    }
    
    
    /*==========================================
    PIQUENIQUE
    ==========================================*/
    
    else if(
    texto.includes("piquenique")
    ){
    
    resposta =
    "🧺 É permitido fazer piquenique apenas nas áreas autorizadas, mantendo o ambiente sempre limpo.";
    
    }
    
    
    /*==========================================
    ACAMPAMENTO
    ==========================================*/
    
    else if(
    texto.includes("acampar") ||
    texto.includes("acampamento")
    ){
    
    resposta =
    "🏕️ Não é permitido acampar na Lagoa Cristalina, pois é uma área particular com horário de funcionamento.";
    
    }
    
    
    /*==========================================
    INTELIGÊNCIA ARTIFICIAL
    ==========================================*/
    
    else if(
    texto.includes("IA") ||
    texto.includes("inteligência artificial") ||
    texto.includes("inteligencia artificial")
    ){
    
    resposta =
    "🤖 A Inteligência Artificial auxilia no atendimento aos turistas, controle inteligente de visitantes e monitoramento ambiental da Lagoa Cristalina.";
    
    }
    
    
    /*==========================================
    PLANO
    ==========================================*/
    
    else if(
    texto.includes("plano")
    ){
    
    resposta =
    "📈 O plano inclui chatbot turístico, controle inteligente de visitantes e monitoramento ambiental.";
    
    }

    /*==========================================
RIO VERMELHO
==========================================*/

else if(
    texto.includes("6")
    ){
    
    resposta =
    `🌊 O Rio Vermelho é de livre acesso e não possui limite de permanência.
    
    A melhor época para visitar é durante a seca, quando suas águas ficam ainda mais avermelhadas.
    
    Caso queira saber por que ele recebe esse nome, digite:
    👉 "A"`;
    
    }
    
    
    /*==========================================
    POR QUE O RIO É VERMELHO
    ==========================================*/
    
    else if(
    texto.includes("A") ||
    texto.includes("a")
    ){
    
    resposta =
    `🔴 O Rio Vermelho recebe esse nome por causa da grande quantidade de sedimentos e minerais presentes em seu leito.
    
    Durante o verão amazônico (período de seca), a água fica com uma coloração avermelhada ainda mais intensa, tornando-se um dos atrativos mais bonitos da região.`;
    
    }
    
    
    /*==========================================
    TRILHA
    ==========================================*/
    
    else if(
    texto.includes("5")
    ){
    
    resposta =
    `🌳 Trilha da Lagoa Cristalina
    
    • Aproximadamente 1.000 metros.
    
    • Caminhada de 20 a 25 minutos.
    
    • Percurso em mata fechada.
    
    Ao final da trilha você encontrará um igarapé alimentado pelas águas do Rio Vermelho.
    
    O local possui águas mais escuras, maior profundidade e um excelente espaço para banho e contemplação da natureza.`;
    
    }
    
    
    /*==========================================
    OUTRAS ATRAÇÕES
    ==========================================*/
    
    else if(
    texto.includes("atrações") ||
    texto.includes("atracoes") ||
    texto.includes("o que tem") ||
    texto.includes("tem mais")
    ){
    
    resposta =
    `🌿 Além da Lagoa Cristalina você também pode conhecer:
    
    🌊 Rio Vermelho
    
    🏞️ Rio Cristal
    
    🌳 Trilha ecológica
    
    🍽️ Restaurante Regional
    
    📸 Áreas para fotos
    
    🚗 Estacionamento
    
    🚻 Banheiros`;
    
    }
    
    
    /*==========================================
    PRESERVAÇÃO
    ==========================================*/
    
    else if(
    texto.includes("natureza") ||
    texto.includes("preservação") ||
    texto.includes("preservacao") ||
    texto.includes("meio ambiente")
    ){
    
    resposta =
    "🌿 A Lagoa Cristalina incentiva o turismo sustentável. Preserve a natureza, não jogue lixo e siga todas as regras durante sua visita.";
    
    }
    
    
    /*==========================================
    CONTATO
    ==========================================*/
    
    else if(
    texto.includes("telefone") ||
    texto.includes("contato") ||
    texto.includes("whatsapp")
    ){
    
    resposta =
    "📞 Para mais informações entre em contato diretamente com a administração da Lagoa Cristalina.";
    
    }
    
    
    /*==========================================
    OBRIGADO
    ==========================================*/
    
    else if(
    texto.includes("obrigado") ||
    texto.includes("obrigada") ||
    texto.includes("valeu")
    ){
    
    resposta =
    "😊 Foi um prazer ajudar! Esperamos sua visita à Lagoa Cristalina. Tenha um ótimo dia!";
    
    }
    
    
    /*==========================================
    DESPEDIDA
    ==========================================*/
    
    else if(
    texto.includes("tchau") ||
    texto.includes("até mais") ||
    texto.includes("ate mais") ||
    texto.includes("flw")
    ){
    
    resposta =
    "👋 Até logo! Sempre que precisar estarei aqui para ajudar.";
    
    }
    
    
    /*==========================================
    RESPOSTA PADRÃO
    ==========================================*/
    
    else{
    
    resposta =
    `🤖 Desculpe, ainda não encontrei essa informação.
    
    Você pode perguntar sobre:
    
    🕗 Horário
    
    💰 Preço
    
    📍 Localização
    
    🍽️ Cardápio
    
    🌊 Banho
    
    🌳 Trilha
    
    🔴 Rio Vermelho
    
    🚗 Estacionamento
    
    📋 Regras
    
    🍴 Restaurante
    
    📸 Fotos
    
    👨‍👩‍👧 Crianças
    
    🚌 Excursões
    
    🤖 Inteligência Artificial`;
    
    }
    
    
    /*==========================================
    ENVIA RESPOSTA
    ==========================================*/
    
    setTimeout(function(){
    
    adicionarMensagem(
    "🤖 LagoaChat",
    resposta
    );
    
    },600);
    
    }
    
    
    /*==========================================
    ENTER
    ==========================================*/
    
    pergunta.addEventListener("keypress", function(event){
    
    if(event.key==="Enter"){
    
    enviar();
    
    }
    
    });
    
    
    /*==========================================
    ANIMAÇÕES
    ==========================================*/
    
    const elementos =
    document.querySelectorAll(".card,.item,.galeria img");
    
    elementos.forEach(function(el){
    
    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition="0.6s";
    
    });
    
    window.addEventListener("scroll",function(){
    
    elementos.forEach(function(el){
    
    let posicao =
    el.getBoundingClientRect().top;
    
    if(posicao < window.innerHeight - 100){
    
    el.style.opacity="1";
    el.style.transform="translateY(0)";
    
    }
    
    });
    
    });