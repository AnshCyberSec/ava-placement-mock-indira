/**
 * PROJECT INDIRA - CONFIGURATION
 * 
 * Yahan par hum aapki Supabase details aur assessment ki settings rakhenge.
 * Isse code maintain karna aasan ho jata hai.
 */

const CONFIG = {
    // Candidate Details
    CANDIDATE_NAME: "Indira Priyadarshini Nayak",
    ASSESSMENT_TITLE: "Java Developer – Campus Placement Mock Assessment",
    
    // Assessment Settings
    TOTAL_QUESTIONS: 100,
    TOTAL_MARKS: 100,
    DURATION_MINUTES: 90,
    DIFFICULTY: "Easy to Moderate",
    
    // Supabase Configuration
    SUPABASE: {
        // Yahan apna Project URL dalein (jaise: https://uxhwfzjpibdssqlypuxb.supabase.co)
        URL: "https://uxhwfzjpibdssqlypuxb.supabase.co", 
        
        // Yahan apni Publishable / Anon Key dalein (jo lambi si string hai)
        ANON_KEY: "sb_publishable_uTkuM1BrzWYpf1_ISXp07Q_hDAuGEkx" 
    },
    
    // Local Storage Keys (Progress save karne ke liye)
    STORAGE_KEYS: {
        PROGRESS: "indira_assessment_progress",
        RESULT: "indira_assessment_result"
    }
};

// Make config available globally
window.CONFIG = CONFIG;