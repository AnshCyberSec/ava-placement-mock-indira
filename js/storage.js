/**
 * PROJECT INDIRA - LOCAL STORAGE MANAGER (storage.js)
 * 
 * Ye file browser ke localStorage ka use karke candidate ka progress save karti hai.
 * Agar page refresh ho jaye, toh yahan se data wapas load ho jata hai.
 */

const StorageManager = {
    
    /**
     * Progress ko local storage mein save karta hai
     * @param {Object} progressData - { answers: {}, markedForReview: [], timeLeft: 5400, currentIndex: 0 }
     */
    saveProgress: function(progressData) {
        try {
            const key = window.CONFIG.STORAGE_KEYS.PROGRESS;
            localStorage.setItem(key, JSON.stringify(progressData));
        } catch (error) {
            console.error("Error saving progress to localStorage:", error);
        }
    },

    /**
     * Local storage se progress load karta hai
     * @returns {Object|null} - Saved progress data or null if not found
     */
    loadProgress: function() {
        try {
            const key = window.CONFIG.STORAGE_KEYS.PROGRESS;
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error("Error loading progress from localStorage:", error);
            return null;
        }
    },

    /**
     * Progress ko clear karta hai (jab test submit ho jaye)
     */
    clearProgress: function() {
        try {
            const key = window.CONFIG.STORAGE_KEYS.PROGRESS;
            localStorage.removeItem(key);
        } catch (error) {
            console.error("Error clearing progress:", error);
        }
    },

    /**
     * Result ko session storage mein save karta hai (result page par bhejne ke liye)
     * @param {Object} resultData - Final result object
     */
    saveResult: function(resultData) {
        try {
            const key = window.CONFIG.STORAGE_KEYS.RESULT;
            // Session storage use kar rahe hain taaki tab band hone par data clear ho jaye
            sessionStorage.setItem(key, JSON.stringify(resultData));
            // Backup ke liye local storage mein bhi save kar dete hain
            localStorage.setItem(key, JSON.stringify(resultData));
        } catch (error) {
            console.error("Error saving result:", error);
        }
    },

    /**
     * Result ko load karta hai
     * @returns {Object|null} - Result data or null
     */
    loadResult: function() {
        try {
            const key = window.CONFIG.STORAGE_KEYS.RESULT;
            const data = sessionStorage.getItem(key) || localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error("Error loading result:", error);
            return null;
        }
    },

    /**
     * Result ko clear karta hai
     */
    clearResult: function() {
        try {
            const key = window.CONFIG.STORAGE_KEYS.RESULT;
            sessionStorage.removeItem(key);
            localStorage.removeItem(key);
        } catch (error) {
            console.error("Error clearing result:", error);
        }
    }
};

// Make StorageManager available globally
window.StorageManager = StorageManager;