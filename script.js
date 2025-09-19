const projectName = 'random-quote-machine';
let quotesData = [];

const colors = [
  '#16a085', '#27ae60', '#2c3e50', '#f39c12',
  '#e74c3c', '#9b59b6', '#FB6964', '#342224',
  '#472E32', '#BDBB99', '#77B1A9', '#73A857'
];

let currentQuote = '';
let currentAuthor = '';

// Fetch quotes once and store them globally
async function getQuotes() {
    try {
        const response = await fetch(
            'https://gist.githubusercontent.com/camperbot/5a022b72e96c4c9585c32bf6a75f62d9/raw/e3c6895ce42069f0ee7e991229064f167fe8ccdc/quotes.json'
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonQuotes = await response.json();
        quotesData = typeof jsonQuotes === 'string' ? JSON.parse(jsonQuotes) : jsonQuotes.quotes;
        return quotesData;
    } catch (error) {
        console.error('Failed to fetch quotes:', error);
        return null;
    }
}

// Return a random quote object
function getRandomQuote() {
    const index = Math.floor(Math.random() * quotesData.length);
    return quotesData[index];
}

// Display a random quote
function getQuote() {
    if (!quotesData || quotesData.length === 0) return;

    const randomQuote = getRandomQuote();
    currentQuote = randomQuote.quote;
    currentAuthor = randomQuote.author;

    // Update Twitter link
    const tweetBtn = document.getElementById('tweet-quote');
    tweetBtn.href =
      'https://twitter.com/intent/tweet?hashtags=quotes&related=freecodecamp&text=' +
      encodeURIComponent('"' + currentQuote + '" ' + currentAuthor);

    // Update Tumblr link
    const tumblrBtn = document.getElementById('tumblr-quote');
    tumblrBtn.href =
      'https://www.tumblr.com/widgets/share/tool?posttype=quote&tags=quotes,freecodecamp&caption=' +
      encodeURIComponent(currentAuthor) +
      '&content=' +
      encodeURIComponent(currentQuote) +
      '&canonicalUrl=https%3A%2F%2Fwww.tumblr.com%2Fbuttons&shareSource=tumblr_share_button';

    // Animate quote text
    const quoteText = document.querySelector('.quote-text');
    const quoteAuthor = document.querySelector('.quote-author');

    fadeOutIn(quoteText, () => {
        document.getElementById('text').textContent = currentQuote;
    });

    fadeOutIn(quoteAuthor, () => {
        document.getElementById('author').textContent = currentAuthor;
    });

    // Random color change
    const color = colors[Math.floor(Math.random() * colors.length)];
    animateColor(document.body, color, 1000);
    document.querySelectorAll('.btn').forEach(btn => animateColor(btn, color, 1000));
}

// Fade out/in helper
function fadeOutIn(element, callback) {
    element.style.transition = 'opacity 0.5s';
    element.style.opacity = 0;
    setTimeout(() => {
        if (callback) callback();
        element.style.opacity = 1;
    }, 500);
}

// Animate color helper
function animateColor(element, color, duration) {
    element.style.transition = `background-color ${duration}ms, color ${duration}ms`;
    element.style.backgroundColor = color;
    // element.style.color = color;
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    await getQuotes(); // fetch quotes once
    getQuote();

    const newQuoteBtn = document.getElementById('new-quote');
    newQuoteBtn.addEventListener('click', getQuote);
});
