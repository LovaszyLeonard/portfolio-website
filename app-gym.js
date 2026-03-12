const exerciseSelect = document.getElementById('exercise-select');
const weightInput = document.getElementById('weight-input');
const repsInput = document.getElementById('reps-input');
const unitSelect = document.getElementById('unit-select');
const calcBtn = document.getElementById('calc-btn');
const resultDisplay = document.getElementById('result-display');
const exerciseNameDisplay = document.getElementById('exercise-name-display');
const onermValue = document.getElementById('onerm-value');
const p95 = document.getElementById('p95');
const p90 = document.getElementById('p90');
const p85 = document.getElementById('p85');
const p80 = document.getElementById('p80');

calcBtn.addEventListener('click', () => {
    const weight = parseFloat(weightInput.value);
    const reps = parseInt(repsInput.value);
    const unit = unitSelect.value;
    const exercise = exerciseSelect.value;

    if (!weight || weight <= 0 || !reps || reps <= 0) {
        alert("Please enter a valid weight and number of reps.");
        return;
    }

    let oneRepMax;
    if (reps === 1) {
        oneRepMax = weight;
    } else {
        oneRepMax = weight * (1 + (reps / 30));
    }

    exerciseNameDisplay.textContent = `Estimated 1RM for ${exercise}:`;
    onermValue.textContent = `${Math.round(oneRepMax)} ${unit}`;
    
    p95.textContent = `${Math.round(oneRepMax * 0.95)} ${unit}`;
    p90.textContent = `${Math.round(oneRepMax * 0.90)} ${unit}`;
    p85.textContent = `${Math.round(oneRepMax * 0.85)} ${unit}`;
    p80.textContent = `${Math.round(oneRepMax * 0.80)} ${unit}`;

    resultDisplay.style.display = 'block';
});