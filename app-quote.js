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

        const quoteHtml = `
            <div style="font-size: 1.5rem; color: #ffffff; font-style: italic; line-height: 1.6; margin-bottom: 1rem;">"${data.quote}"</div>
            <div style="font-size: 1.2rem; color: rgb(61, 106, 255); font-weight: 600;">- ${data.author}</div>
        `;

        quoteContainer.innerHTML = quoteHtml;

    } catch (error) {
        loadingText.style.display = 'block';
        loadingText.innerText = "Error fetching quote. Please try again.";
        loadingText.style.color = "#ff3d3d";
        console.error("API Error:", error);
    } finally {
        generateBtn.disabled = false;
    }
}

generateBtn.addEventListener('click', getRandomQuote);
getRandomQuote();