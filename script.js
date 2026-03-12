// 1. Grab our HTML elements
const quoteContainer = document.getElementById('quote-container');
const loadingText = document.getElementById('loading-message');
const generateBtn = document.getElementById('generate-btn');

// 2. The function that fetches the data
async function getRandomQuote() {
    // Show loading text and disable the button so the user doesn't spam click it
    loadingText.style.display = 'block';
    quoteContainer.innerHTML = '';
    generateBtn.disabled = true;

    try {
        // Fetch a random quote from the public API
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();

        // Hide loading text
        loadingText.style.display = 'none';

        // Build the quote card HTML
        const card = document.createElement('div');
        card.className = 'quote-card';
        card.innerHTML = `
            <div class="quote-text">"${data.quote}"</div>
            <div class="quote-author">- ${data.author}</div>
        `;

        // Inject it into the page
        quoteContainer.appendChild(card);

    } catch (error) {
        // Handle errors gracefully
        loadingText.innerText = "Error fetching quote. Please try again.";
        loadingText.style.color = "red";
        console.error("API Error:", error);
    } finally {
        // Re-enable the button whether it succeeded or failed
        generateBtn.disabled = false;
    }
}

// 3. Listen for a button click to run the function
generateBtn.addEventListener('click', getRandomQuote);

// 4. Automatically fetch one quote when the page first loads!
getRandomQuote();