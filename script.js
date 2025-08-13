
const quotes = [
    { q: "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.", a: "Muhammad Ali Jinnah" },
    { q: "Think 100 times before you take a decision, but once that decision is taken, stand by it as one man.", a: "Muhammad Ali Jinnah" },
    { q: "Expect the best, prepare for the worst.", a: "Muhammad Ali Jinnah" },
    { q: "No struggle can ever succeed without women participating side by side with men.", a: "Muhammad Ali Jinnah" },
    { q: "There are two powers in the world; one is the sword and the other is the pen. There is a third power stronger than both, that of the women.", a: "Muhammad Ali Jinnah" },
    { q: "Failure is a word unknown to me.", a: "Muhammad Ali Jinnah" }
];

function newQuote() {
    const random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[random].q;
    document.getElementById("author").textContent = "- " + quotes[random].a;
}
