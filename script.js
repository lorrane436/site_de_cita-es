// Array de citações
const quotes = [
    { quote: "A única maneira de fazer um ótimo trabalho é amar o que você faz.", 
      author: "- Steve Jobs" },
    { quote: "A persistência é o caminho do êxito.", 
      author: "- Charles Chaplin" },
    { quote: "O sucesso é a soma de pequenos esforços repetidos dia após dia.", 
      author: "- Robert Collier" },
    { quote: "Se você quer viver uma vida feliz, amarre-se a uma meta, não às pessoas ou às coisas.", 
      author: "- Albert Einstein" },
    { quote: "A imaginação é mais importante que o conhecimento.", 
      author: "- Albert Einstein" },
    { quote: "Programe como se a pessoa que irá manter seu código no futuro fosse um psicopata violento que sabe onde você mora.", author: "- Martin Golding" },
    { quote: "Para conseguir o que quer, você deve olhar além do que você vê.", 
     author: "- O Rei Leão 3" },
    { quote: "O passado pode doer. Mas do jeito que eu vejo, você pode fugir dele, ou… aprender com ele",
      author: "- Rafiki – O Rei Leão" },
    { quote: "A flor que desabrocha na adversidade é a mais rara e linda de todas", 
      author: "- O Imperador – Mulan" },
    { quote: "Todos os nossos sonhos podem se tornar realidade, se nós tivermos a coragem para persegui-los", 
      author: "- Walt Disney" },
    { quote: "O problema não é o problema. O problema é a sua atitude perante o problema",
      author: "- Jack Sparrow – Piratas do Caribe" },
    { quote: "Um dia você será velho o bastante para voltar a ler contos de fadas", 
      author: "- C.S Lewis" }
];

// Seleciona elementos do HTML
const quoteDisplay = document.querySelector('.quote');
const authorDisplay = document.querySelector('.author');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Cópia temporária para evitar repetição
let quotesCopy = [...quotes];

// Função para gerar nova citação sem repetir
function generateNewQuote() {
    if (quotesCopy.length === 0) {
        // Reinicia quando acabarem todas
        quotesCopy = [...quotes];
    }

    const randomIndex = Math.floor(Math.random() * quotesCopy.length);
    const randomQuote = quotesCopy.splice(randomIndex, 1)[0]; // Remove do array temporário

    quoteDisplay.textContent = `"${randomQuote.quote}"`;
    authorDisplay.textContent = randomQuote.author;
}

// Evento do botão
newQuoteBtn.addEventListener('click', generateNewQuote);
