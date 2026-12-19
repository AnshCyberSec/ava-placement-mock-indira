/**
 * PROJECT INDIRA - SCORING ENGINE (scoring.js)
 * Updated for 60-Question Challenging Bank
 */

const ScoringEngine = {

    calculateResult: function(answers, questions) {
        let correctCount = 0;
        let incorrectCount = 0;
        let unansweredCount = 0;

        const categoryStats = {};
        const detailedResponses = [];

        questions.forEach(q => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correctAnswer;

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

        const score = correctCount;
        const totalQuestions = questions.length;

        return {
            score: score,
            totalMarks: totalQuestions,
            correctCount: correctCount,
            incorrectCount: incorrectCount,
            unansweredCount: unansweredCount,
            accuracy: totalQuestions > 0
                ? ((correctCount / totalQuestions) * 100).toFixed(1)
                : "0.0",
            categoryStats: categoryStats,
            responses: detailedResponses
        };
    }
};

window.ScoringEngine = ScoringEngine;
