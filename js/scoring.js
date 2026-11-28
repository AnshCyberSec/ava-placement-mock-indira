/**
 * PROJECT INDIRA - SCORING ENGINE (scoring.js)
 * 
 * Ye file result calculate karne ka kaam karti hai.
 * Ise alag rakha gaya hai taaki future mein scoring rules (jaise negative marking) 
 * change karne ho toh sirf yahan change karna pade.
 */

const ScoringEngine = {
    
    /**
     * Candidate ke answers evaluate karta hai.
     * @param {Object} answers - User ke answers { questionId: selectedOptionIndex }
     * @param {Array} questions - Question bank array
     * @returns {Object} - Calculated result data
     */
    calculateResult: function(answers, questions) {
        let correctCount = 0;
        let incorrectCount = 0;
        let unansweredCount = 0;
        
        const categoryStats = {}; // { categoryName: { correct: 0, total: 0 } }
        const detailedResponses = [];

        questions.forEach(q => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correctAnswer;
            
            // Category init
            if (!categoryStats[q.category]) {
                categoryStats[q.category] = { correct: 0, total: 0 };
            }
            categoryStats[q.category].total++;

            if (selected === undefined) {
                unansweredCount++;
            } else if (isCorrect) {
                correctCount++;
                categoryStats[q.category].correct++;
            } else {
                incorrectCount++;
            }

            // Save detailed response for review page
            detailedResponses.push({
                id: q.id,
                question: q.question,
                code: q.code,
                options: q.options,
                selectedOption: selected !== undefined ? selected : null,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation,
                category: q.category,
                difficulty: q.difficulty
            });
        });

        // Score calculation (1 mark per correct answer, no negative marking)
        const score = correctCount; 
        const totalQuestions = questions.length;

        return {
            score: score,
            totalMarks: totalQuestions,
            correctCount: correctCount,
            incorrectCount: incorrectCount,
            unansweredCount: unansweredCount,
            accuracy: ((correctCount / totalQuestions) * 100).toFixed(1),
            categoryStats: categoryStats,
            responses: detailedResponses
        };
    }
};

// Make ScoringEngine available globally
window.ScoringEngine = ScoringEngine;