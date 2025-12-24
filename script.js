document.addEventListener('DOMContentLoaded', function() {
    // Configuration
    const CONFIG = {
        UPDATE_INTERVAL: 50,
        STOP_DELAY: 250,
        REGULAR_MAX: 69,
        POWERBALL_MAX: 26,
        POWERBALL_INDEX: 5
    };

    // Cache DOM elements
    const generateBtn = document.getElementById('generateBtn');
    const currentYearSpan = document.getElementById('currentYear');
    const numberElements = Array.from({ length: 6 }, (_, i) => 
        document.getElementById(`number${i + 1}`)
    );
    
    let isSpinning = false;

    function generateRandomNumber(max) {
        return Math.floor(Math.random() * max) + 1;
    }

    function generatePowerballNumbers() {
        if (isSpinning) return;

        isSpinning = true;
        disableGenerateButton();

        const intervals = [];
        const selectedNumbers = new Set();

        numberElements.forEach((element, index) => {
            const isPowerball = index === CONFIG.POWERBALL_INDEX;
            const maxNum = isPowerball ? CONFIG.POWERBALL_MAX : CONFIG.REGULAR_MAX;
            
            // Start interval for this number
            intervals[index] = setInterval(() => {
                element.textContent = generateRandomNumber(maxNum);
            }, CONFIG.UPDATE_INTERVAL);
            
            // Stop this number after delay
            setTimeout(() => {
                clearInterval(intervals[index]);

                let finalNumber;
                if (isPowerball) {
                    finalNumber = generateRandomNumber(maxNum);
                } else {
                    do {
                        finalNumber = generateRandomNumber(maxNum);
                    } while (selectedNumbers.has(finalNumber));
                    selectedNumbers.add(finalNumber);
                }

                element.textContent = finalNumber;
                
                // Re-enable button after last number
                if (index === numberElements.length - 1) {
                    enableGenerateButton();
                }
            }, CONFIG.STOP_DELAY * (index + 1));
        });
    }

    function disableGenerateButton() {
        generateBtn.disabled = true;
        const icon = generateBtn.querySelector('i');
        if (icon) icon.classList.add('fa-spin');
    }

    function enableGenerateButton() {
        isSpinning = false;
        generateBtn.disabled = false;
        const icon = generateBtn.querySelector('i');
        if (icon) icon.classList.remove('fa-spin');
    }

    function setCurrentYear() {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    function setupEventListeners() {
        generateBtn.addEventListener('click', generatePowerballNumbers);
    }

    function init() {
        setupEventListeners();
        setCurrentYear();
        generatePowerballNumbers();
    }

    init();
});

