/**
 * PROJECT INDIRA - CONFIGURATION
 *
 * Yahan par hum aapki Supabase details aur assessment ki settings rakhenge.
 * Updated for 60-Question Challenging Question Bank — 30 Minutes.
 */

const CONFIG = {
    // Candidate Details
    CANDIDATE_NAME: "Indira Priyadarshini Nayak",
    ASSESSMENT_TITLE: "Java Developer – Campus Placement Mock Assessment",

    // Assessment Settings (60 Challenging Questions, 30 Minutes)
    TOTAL_QUESTIONS: 60,
    TOTAL_MARKS: 60,
    DURATION_MINUTES: 30,
    DIFFICULTY: "Challenging",

    // Supabase Configuration
    SUPABASE: {
        URL: "https://uxhwfzjpibdssqlypuxb.supabase.co",
        ANON_KEY: "sb_publishable_uTkuM1BrzWYpf1_ISXp07Q_hDAuGEkx"
    },

    // Local Storage Keys
    STORAGE_KEYS: {
        PROGRESS: "indira_assessment_progress",
        RESULT: "indira_assessment_result"
    }
};

window.CONFIG = CONFIG;
