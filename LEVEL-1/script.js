/**
 * Cognifyz Technologies - Web Developer Internship
 * Level 1, Task 2: JavaScript Interactivity
 * 
 * This script provides the client-side logic for the interactive widgets in index.html.
 * Designed to be clean, modular, and easy for a beginner to study.
 */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize all widgets when DOM is ready
    initFormFeedback();
    initColorChanger();
    initTimeGreeting();
    initCalculator();
});

// ==========================================
// 0. FORM HANDLING
// ==========================================
function initFormFeedback() {
    const form = document.getElementById("sampleForm");
    const feedback = document.getElementById("formFeedback");

    window.handleFormSubmit = (event) => {
        event.preventDefault(); // Stop standard page reload on submit
        const username = document.getElementById("username").value.trim();
        
        if (username) {
            feedback.textContent = `Thank you, ${username}! Your form was successfully submitted.`;
            feedback.className = "form-feedback success";
            
            // Clear input after a short delay
            setTimeout(() => {
                form.reset();
                feedback.textContent = "";
            }, 4000);
        }
    };
}

// ==========================================
// 1. COLOR CHANGER (Task 2.1)
// ==========================================
function initColorChanger() {
    const colorBtn = document.getElementById("colorBtn");
    const colorPreview = document.getElementById("colorPreview");
    const colorLabel = document.getElementById("colorLabel");

    // Curated list of premium, modern colors
    const colors = [
        { name: "Indigo", value: "#4f46e5" },
        { name: "Emerald", value: "#10b981" },
        { name: "Amber", value: "#f59e0b" },
        { name: "Rose", value: "#f43f5e" },
        { name: "Violet", value: "#8b5cf6" },
        { name: "Cyan", value: "#06b6d4" }
    ];

    let currentColorIndex = 0;

    colorBtn.addEventListener("click", () => {
        // Increment index and cycle back to 0 using modulo
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        const selectedColor = colors[currentColorIndex];

        // Apply new background color and update label text
        colorPreview.style.backgroundColor = selectedColor.value;
        colorLabel.textContent = `${selectedColor.value} (${selectedColor.name})`;

        // Dynamic text color adjustment based on background tone for accessibility
        if (selectedColor.name === "Amber" || selectedColor.name === "Cyan") {
            colorPreview.style.color = "#0f172a"; // Dark text for bright backgrounds
        } else {
            colorPreview.style.color = "#ffffff"; // White text for darker backgrounds
        }
    });
}

// ==========================================
// 2. TIME-BASED GREETING ALERT (Task 2.2)
// ==========================================
function initTimeGreeting() {
    const currentTimeText = document.getElementById("currentTime");
    const greetingText = document.getElementById("greetingText");
    const greetingIcon = document.getElementById("greetingIcon");
    const triggerGreetingBtn = document.getElementById("triggerGreetingBtn");

    // Modal elements for premium alert box
    const greetingModal = document.getElementById("greetingModal");
    const modalIcon = document.getElementById("modalIcon");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");
    const modalCloseBtn = document.getElementById("modalCloseBtn");

    // Helper: Generate greeting details based on hour
    function getGreetingDetails(hour) {
        if (hour >= 5 && hour < 12) {
            return {
                text: "Good Morning!",
                icon: "☀️",
                message: "Good morning! Wishing you a productive and creative day of coding.",
                accent: "#f59e0b"
            };
        } else if (hour >= 12 && hour < 18) {
            return {
                text: "Good Afternoon!",
                icon: "🌤️",
                message: "Good afternoon! Keep up the momentum and great work.",
                accent: "#10b981"
            };
        } else {
            return {
                text: "Good Evening!",
                icon: "🌙",
                message: "Good evening! Time to wind down or enjoy some peaceful evening coding.",
                accent: "#6366f1"
            };
        }
    }

    // Update time clock every second
    function updateClock() {
        const now = new Date();
        
        // Format time as hh:mm:ss AM/PM
        const timeString = now.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        
        currentTimeText.textContent = timeString;

        // Update in-page widget greeting text based on current hour
        const currentHour = now.getHours();
        const details = getGreetingDetails(currentHour);
        
        greetingText.textContent = details.text;
        greetingText.style.color = details.accent;
        greetingIcon.textContent = details.icon;
    }

    // Start clock tick and run initial draw
    setInterval(updateClock, 1000);
    updateClock();

    // Custom Greeting Modal Popup trigger (Modern Alert alternative)
    triggerGreetingBtn.addEventListener("click", () => {
        const now = new Date();
        const details = getGreetingDetails(now.getHours());

        // Update modal content dynamically
        modalIcon.textContent = details.icon;
        modalTitle.textContent = details.text;
        modalMessage.textContent = details.message;

        // Show modal with CSS transition
        greetingModal.classList.add("active");
    });

    // Close Modal Event listeners
    modalCloseBtn.addEventListener("click", () => {
        greetingModal.classList.remove("active");
    });

    greetingModal.addEventListener("click", (e) => {
        if (e.target === greetingModal) {
            greetingModal.classList.remove("active");
        }
    });
}

// ==========================================
// 3. BASIC CALCULATOR (Task 2.3)
// ==========================================
function initCalculator() {
    const calcBtn = document.getElementById("calcBtn");
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const operatorSelect = document.getElementById("operator");
    const calcResultVal = document.getElementById("calcResult");

    calcBtn.addEventListener("click", () => {
        // Parse inputs to floating-point numbers
        const num1 = parseFloat(num1Input.value);
        const num2 = parseFloat(num2Input.value);
        const op = operatorSelect.value;

        // Input validation
        if (isNaN(num1) || isNaN(num2)) {
            calcResultVal.textContent = "Error: Input Numbers";
            calcResultVal.style.color = "#ef4444";
            return;
        }

        let result = 0;

        // Perform calculation based on operator selection
        switch (op) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                if (num2 === 0) {
                    calcResultVal.textContent = "Error: Div by 0";
                    calcResultVal.style.color = "#ef4444";
                    return;
                }
                result = num1 / num2;
                break;
            default:
                result = "Error";
        }

        // Format result (limit decimal places if float)
        if (typeof result === "number") {
            // Check if result has decimals
            if (result % 1 !== 0) {
                result = parseFloat(result.toFixed(4));
            }
            calcResultVal.style.color = "#0f172a";
        }

        // Display results with a micro-fade transition
        calcResultVal.style.opacity = 0;
        setTimeout(() => {
            calcResultVal.textContent = result;
            calcResultVal.style.opacity = 1;
        }, 100);
    });
}
