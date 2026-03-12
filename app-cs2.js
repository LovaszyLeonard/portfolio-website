const cpuData = [
    { name: "AMD Ryzen 9 7950X3D", score: 480 },
    { name: "AMD Ryzen 7 7800X3D", score: 450 },
    { name: "AMD Ryzen 9 5950X", score: 320 },
    { name: "AMD Ryzen 7 5800X3D", score: 380 },
    { name: "AMD Ryzen 5 7600X", score: 250 },
    { name: "AMD Ryzen 5 5600X", score: 200 },
    { name: "AMD Ryzen 5 3600", score: 140 },
    { name: "Intel Core i9-14900K", score: 460 },
    { name: "Intel Core i9-13900K", score: 440 },
    { name: "Intel Core i7-13700K", score: 350 },
    { name: "Intel Core i5-13600K", score: 300 },
    { name: "Intel Core i9-12900K", score: 310 },
    { name: "Intel Core i5-12400F", score: 190 },
    { name: "Intel Core i3-12100F", score: 130 },
    { name: "Intel Core i7-10700K", score: 170 },
    { name: "Intel Core i5-10400F", score: 120 }
];

const gpuData = [
    { name: "NVIDIA RTX 4090", score: 600 },
    { name: "NVIDIA RTX 4080", score: 520 },
    { name: "NVIDIA RTX 4070 Ti", score: 480 },
    { name: "NVIDIA RTX 4070", score: 450 },
    { name: "NVIDIA RTX 4060 Ti", score: 320 },
    { name: "NVIDIA RTX 3090", score: 460 },
    { name: "NVIDIA RTX 3080", score: 410 },
    { name: "NVIDIA RTX 3070", score: 340 },
    { name: "NVIDIA RTX 3060 Ti", score: 290 },
    { name: "NVIDIA RTX 3060", score: 250 },
    { name: "NVIDIA RTX 2080 Ti", score: 300 },
    { name: "NVIDIA RTX 2060", score: 180 },
    { name: "NVIDIA GTX 1660 Super", score: 150 },
    { name: "NVIDIA GTX 1060 6GB", score: 100 },
    { name: "AMD RX 7900 XTX", score: 550 },
    { name: "AMD RX 7900 XT", score: 500 },
    { name: "AMD RX 7800 XT", score: 440 },
    { name: "AMD RX 6800 XT", score: 400 },
    { name: "AMD RX 6700 XT", score: 350 },
    { name: "AMD RX 6600 XT", score: 230 }
];

const cpuSelect = document.getElementById('cpu-select');
const gpuSelect = document.getElementById('gpu-select');
const calcBtn = document.getElementById('calc-btn');
const resultDisplay = document.getElementById('result-display');
const fpsValue = document.getElementById('fps-value');

cpuData.forEach(cpu => {
    const option = document.createElement('option');
    option.value = cpu.score;
    option.textContent = cpu.name;
    cpuSelect.appendChild(option);
});

gpuData.forEach(gpu => {
    const option = document.createElement('option');
    option.value = gpu.score;
    option.textContent = gpu.name;
    gpuSelect.appendChild(option);
});

calcBtn.addEventListener('click', () => {
    const cpuScore = parseInt(cpuSelect.value);
    const gpuScore = parseInt(gpuSelect.value);

    if (cpuScore === 0 || gpuScore === 0) {
        alert("Please select both a CPU and a GPU.");
        return;
    }

    const estimatedFPS = Math.floor((cpuScore + gpuScore) / 2);

    fpsValue.textContent = estimatedFPS + " FPS";
    resultDisplay.style.display = 'block';

    if (estimatedFPS >= 240) {
        fpsValue.style.color = '#00e676';
        fpsValue.style.textShadow = '0 0 20px rgba(0, 230, 118, 0.4)';
    } else if (estimatedFPS >= 144) {
        fpsValue.style.color = '#3d6aff';
        fpsValue.style.textShadow = '0 0 20px rgba(61, 106, 255, 0.4)';
    } else {
        fpsValue.style.color = '#ff3d3d';
        fpsValue.style.textShadow = '0 0 20px rgba(255, 61, 61, 0.4)';
    }
});