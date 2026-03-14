const quoteContainer = document.getElementById('quote-container');
const loadingText = document.getElementById('loading-message');
const generateBtn = document.getElementById('generate-btn');

async function getRandomQuote() {

    loadingText.style.display = 'block';
    quoteContainer.innerHTML = '';
    generateBtn.disabled = true;

    try {

        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();


        loadingText.style.display = 'none';


        const card = document.createElement('div');
        card.className = 'quote-card';
        card.innerHTML = `
            <div class="quote-text">"${data.quote}"</div>
            <div class="quote-author">- ${data.author}</div>
        `;


        quoteContainer.appendChild(card);

    } catch (error) {

        loadingText.innerText = "Error fetching quote. Please try again.";
        loadingText.style.color = "red";
        console.error("API Error:", error);
    } finally {

        generateBtn.disabled = false;
    }
}


generateBtn.addEventListener('click', getRandomQuote);


getRandomQuote();