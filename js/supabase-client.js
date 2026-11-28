/**
 * PROJECT INDIRA - SUPABASE CLIENT (supabase-client.js)
 * 
 * Ye file Supabase database mein result save karne ka kaam karti hai.
 * Hum standard REST API (fetch) ka use kar rahe hain taaki koi extra library load na ho.
 */

const SupabaseClient = {
    
    /**
     * Supabase database mein result save karta hai
     * @param {Object} resultData - Result object containing score, responses, etc.
     * @returns {Promise<boolean>} - true if saved successfully, false otherwise
     */
    saveResult: async function(resultData) {
        // Check if Supabase is configured properly
        const url = window.CONFIG.SUPABASE.URL;
        const key = window.CONFIG.SUPABASE.ANON_KEY;

        if (!url || url.includes("YOUR_PROJECT_URL") || !key || key.includes("YOUR_PUBLISHABLE_KEY")) {
            console.warn("Supabase is not configured. Result will not be saved to the database.");
            return false; 
        }

        try {
            // 1. Prepare the payload as per our database schema
            const assessmentPayload = {
                candidate_name: resultData.candidateName,
                assessment_id: "java-dev-campus-mock-2025", // Can be dynamic later
                score: resultData.score,
                correct_count: resultData.correctCount,
                incorrect_count: resultData.incorrectCount,
                unanswered_count: resultData.unansweredCount,
                total_questions: 100,
                time_taken_seconds: resultData.timeTakenSeconds,
                submitted_at: resultData.submittedAt,
                category_breakdown: resultData.categoryStats,
                client_metadata: {
                    userAgent: navigator.userAgent,
                    screenSize: `${window.innerWidth}x${window.innerHeight}`
                }
            };

            // 2. Insert into 'assessments' table
            const response = await fetch(`${url}/rest/v1/assessments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': key,
                    'Authorization': `Bearer ${key}`,
                    'Prefer': 'return=representation' // Returns the inserted row so we get the ID
                },
                body: JSON.stringify(assessmentPayload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Supabase Error: ${errorData.message || response.statusText}`);
            }

            const insertedData = await response.json();
            
            // Agar database se ID mili hai, toh responses save karte hain
            if (insertedData && insertedData.length > 0) {
                const assessmentId = insertedData[0].id;
                console.log("Assessment saved successfully with ID:", assessmentId);
                
                // 3. Save individual responses (Optional - if you want detailed breakdown in DB)
                // Note: This can be done via Edge Function in the future for better security. 
                // Currently, we are just inserting to assessments table for simplicity.
                
                return true;
            }
            
            return false;

        } catch (error) {
            console.error("Failed to save result to Supabase:", error);
            // We don't want to interrupt the candidate experience if DB save fails
            return false;
        }
    }
};

// Make SupabaseClient available globally
window.SupabaseClient = SupabaseClient;