const q1 = document.getElementById('q1');
const q2 = document.getElementById('q2');
const q3 = document.getElementById('q3');
const calcBtn = document.getElementById('calc-btn');
const resultDisplay = document.getElementById('result-display');
const riskValue = document.getElementById('risk-value');
const threatLevel = document.getElementById('threat-level');

calcBtn.addEventListener('click', () => {
    let riskScore = 5; 
    
    riskScore += parseInt(q1.value);
    riskScore += parseInt(q2.value);
    riskScore += parseInt(q3.value);

    if (riskScore > 99) riskScore = 99;

    riskValue.textContent = riskScore + "%";

    if (riskScore <= 20) {
        riskValue.style.color = '#00e676';
        riskValue.style.textShadow = '0 0 20px rgba(0, 230, 118, 0.4)';
        threatLevel.textContent = "Low Risk";
        threatLevel.style.color = '#00e676';
    } else if (riskScore <= 50) {
        riskValue.style.color = '#f1c40f';
        riskValue.style.textShadow = '0 0 20px rgba(241, 196, 15, 0.4)';
        threatLevel.textContent = "Moderate Risk";
        threatLevel.style.color = '#f1c40f';
    } else {
        riskValue.style.color = '#ff3d3d';
        riskValue.style.textShadow = '0 0 20px rgba(255, 61, 61, 0.4)';
        threatLevel.textContent = "Critical Risk";
        threatLevel.style.color = '#ff3d3d';
    }

    resultDisplay.style.display = 'block';
});