/**
 * PROJECT INDIRA - UI UTILITIES (ui.js)
 * 
 * Ye file common UI tasks ke liye helper functions rakhti hai.
 */

const UIUtils = {
    
    /**
     * Seconds ko MM:SS format mein convert karta hai
     * @param {number} totalSeconds 
     * @returns {string} e.g., "89:45"
     */
    formatTime: function(totalSeconds) {
        if (totalSeconds < 0) totalSeconds = 0;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    },

    /**
     * Modal ko show karta hai
     * @param {string} modalId 
     */
    showModal: function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }
    },

    /**
     * Modal ko hide karta hai
     * @param {string} modalId 
     */
    hideModal: function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scroll
        }
    },

    /**
     * Page ko top par scroll karta hai (jab naya question load ho)
     * @param {string} elementId - Optional, scroll to specific element
     */
    scrollToTop: function(elementId = null) {
        if (elementId) {
            const el = document.getElementById(elementId);
            if (el) {
                el.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
        }
        // Default: scroll the question section to top
        const questionSection = document.querySelector('.question-section');
        if (questionSection) {
            questionSection.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },

    /**
     * Button par loading state dikhata hai
     * @param {HTMLElement} button 
     * @param {string} loadingText 
     */
    setButtonLoading: function(button, loadingText = "Loading...") {
        if (!button) return;
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = loadingText;
        button.disabled = true;
    },

    /**
     * Button ki loading state hatata hai
     * @param {HTMLElement} button 
     */
    removeButtonLoading: function(button) {
        if (!button) return;
        if (button.dataset.originalText) {
            button.innerHTML = button.dataset.originalText;
            delete button.dataset.originalText;
        }
        button.disabled = false;
    },

    /**
     * Simple confirmation dialog (browser native)
     * @param {string} message 
     * @returns {boolean}
     */
    confirmAction: function(message) {
        return window.confirm(message);
    }
};

// Make UIUtils available globally
window.UIUtils = UIUtils;