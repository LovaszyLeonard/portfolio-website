const testBox = document.getElementById('test-box');
const instruction = document.getElementById('instruction');
const resultDisplay = document.getElementById('result-display');
const timeValue = document.getElementById('time-value');
const rankValue = document.getElementById('rank-value');

let state = 'start';
let startTime;
let timeoutId;

const ranks = [
    { time: 100, name: "Tier One / Pro", color: "#e1306c" },
    { time: 265, name: "Global Elite", color: "#3d6aff" },
    { time: 500, name: "Master Guardian", color: "#00e676" },
    { time: 600, name: "Gold Nova", color: "#f1c40f" },
    { time: Infinity, name: "Silver", color: "#b0b0b0" }
];

testBox.addEventListener('click', () => {
    if (state === 'start' || state === 'result') {
        state = 'waiting';
        testBox.style.background = '#ff3d3d';
        testBox.style.borderColor = '#ff3d3d';
        testBox.style.boxShadow = '0 0 30px rgba(255, 61, 61, 0.4)';
        instruction.textContent = 'Wait for green...';
        resultDisplay.style.display = 'none';

        const randomDelay = Math.floor(Math.random() * 3000) + 2000;
        
        timeoutId = setTimeout(() => {
            state = 'click';
            testBox.style.background = '#00e676';
            testBox.style.borderColor = '#00e676';
            testBox.style.boxShadow = '0 0 40px rgba(0, 230, 118, 0.6)';
            instruction.textContent = 'CLICK!';
            startTime = Date.now();
        }, randomDelay);
        
    } else if (state === 'waiting') {
        clearTimeout(timeoutId);
        state = 'start';
        testBox.style.background = 'rgba(255, 255, 255, 0.05)';
        testBox.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        testBox.style.boxShadow = 'none';
        instruction.textContent = 'Too early! Click to try again.';
        
    } else if (state === 'click') {
        const reactionTime = Date.now() - startTime;
        state = 'result';
        
        testBox.style.background = 'rgba(20, 20, 20, 0.6)';
        testBox.style.borderColor = 'rgba(61, 106, 255, 0.5)';
        testBox.style.boxShadow = 'none';
        instruction.textContent = 'Click to try again';

        let achievedRank = ranks[ranks.length - 1];
        for (let i = 0; i < ranks.length; i++) {
            if (reactionTime <= ranks[i].time) {
                achievedRank = ranks[i];
                break;
            }
        }

        timeValue.textContent = reactionTime + ' ms';
        rankValue.textContent = achievedRank.name;
        rankValue.style.color = achievedRank.color;
        rankValue.style.textShadow = `0 0 20px ${achievedRank.color}80`;

        resultDisplay.style.display = 'block';
    }
});