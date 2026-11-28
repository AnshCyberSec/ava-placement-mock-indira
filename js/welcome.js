/**
 * PROJECT INDIRA - WELCOME PAGE LOGIC (welcome.js)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const agreeCheckbox = document.getElementById('agree-checkbox');
    const startBtn = document.getElementById('start-btn');
    
    // 1. Checkbox Logic
    // Jab checkbox change ho, toh button enable/disable karo
    if (agreeCheckbox && startBtn) {
        agreeCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                startBtn.disabled = false;
            } else {
                startBtn.disabled = true;
            }
        });
    }

    // 2. Start Button Logic
    if (startBtn) {
        startBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Safety check
            if (!agreeCheckbox.checked) {
                alert("Please read and agree to the instructions to proceed.");
                return;
            }

            // Purana progress clear karein (taaki naya test fresh shuru ho)
            // Agar candidate refresh karke dobara aata hai, toh usko naya test mile.
            // (Note: Agar aap resume functionality chahte hain toh ise change karenge, 
            // par abhi ke liye fresh start karte hain)
            if (window.CONFIG && window.CONFIG.STORAGE_KEYS) {
                localStorage.removeItem(window.CONFIG.STORAGE_KEYS.PROGRESS);
                localStorage.removeItem(window.CONFIG.STORAGE_KEYS.RESULT);
            }

            // Button text update for smooth transition feel
            startBtn.innerHTML = 'Loading Assessment... <span class="btn-arrow">⏳</span>';
            startBtn.disabled = true;

            // Redirect to assessment page
            // Thoda delay taaki candidate ko "Loading" feel ho
            setTimeout(() => {
                window.location.href = 'assessment.html';
            }, 500);
        });
    }
});