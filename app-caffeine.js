const drinksData = [
    { name: "Brewed Coffee (8oz)", mg: 95 },
    { name: "Cold Brew (16oz)", mg: 205 },
    { name: "Espresso (1 shot)", mg: 63 },
    { name: "Monster Energy (16oz)", mg: 160 },
    { name: "Red Bull (8.4oz)", mg: 80 },
    { name: "Celsius (12oz)", mg: 200 },
    { name: "Bang Energy (16oz)", mg: 300 },
    { name: "Black Tea (8oz)", mg: 47 },
    { name: "Green Tea (8oz)", mg: 28 },
    { name: "Coca-Cola (12oz)", mg: 34 },
    { name: "Diet Coke (12oz)", mg: 46 },
    { name: "Pre-Workout (1 scoop)", mg: 250 }
];

const drinkSelect = document.getElementById('drink-select');
const timeInput = document.getElementById('time-input');
const calcBtn = document.getElementById('calc-btn');
const resultDisplay = document.getElementById('result-display');
const mgValue = document.getElementById('mg-value');
const sleepValue = document.getElementById('sleep-value');

drinksData.forEach(drink => {
    const option = document.createElement('option');
    option.value = drink.mg;
    option.textContent = `${drink.name} - ${drink.mg}mg`;
    drinkSelect.appendChild(option);
});

calcBtn.addEventListener('click', () => {
    const initialMg = parseInt(drinkSelect.value);
    const timeVal = timeInput.value;

    if (initialMg === 0 || !timeVal) {
        alert("Please select a drink and the time you consumed it.");
        return;
    }

    const now = new Date();
    const drinkTime = new Date();
    const [hours, minutes] = timeVal.split(':');
    
    drinkTime.setHours(hours, minutes, 0, 0);

    if (drinkTime > now) {
        drinkTime.setDate(drinkTime.getDate() - 1);
    }

    const hoursElapsed = (now - drinkTime) / (1000 * 60 * 60);
    const currentMg = initialMg * Math.pow(0.5, hoursElapsed / 5);

    let hoursToSleep = 0;
    if (currentMg > 10) {
        hoursToSleep = 5 * Math.log2(currentMg / 10);
    }

    const sleepTime = new Date(now.getTime() + (hoursToSleep * 60 * 60 * 1000));
    
    mgValue.textContent = currentMg.toFixed(1) + " mg";
    sleepValue.textContent = sleepTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (currentMg < 10) {
        mgValue.style.color = '#00e676';
        mgValue.style.textShadow = '0 0 20px rgba(0, 230, 118, 0.4)';
        sleepValue.textContent = "Right now!";
    } else if (currentMg < 50) {
        mgValue.style.color = '#f1c40f';
        mgValue.style.textShadow = '0 0 20px rgba(241, 196, 15, 0.4)';
    } else {
        mgValue.style.color = '#ff3d3d';
        mgValue.style.textShadow = '0 0 20px rgba(255, 61, 61, 0.4)';
    }

    resultDisplay.style.display = 'block';
});