/**
 * PROJECT INDIRA - ASSESSMENT ENGINE (assessment.js)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. State Initialization ---
    let currentQuestionIndex = 0;
    let answers = {}; // { questionId: selectedOptionIndex }
    let markedForReview = new Set(); // Set of questionIds
    let timeLeft = window.CONFIG.DURATION_MINUTES * 60; // in seconds
    let timerInterval = null;
    let isSubmitted = false;

    const totalQuestions = window.QUESTIONS.length;

    // DOM Elements
    const qNumberEl = document.getElementById('current-q-number');
    const qCategoryEl = document.getElementById('question-category');
    const qDifficultyEl = document.getElementById('question-difficulty');
    const qTextEl = document.getElementById('question-text');
    const codeContainer = document.getElementById('code-snippet-container');
    const codeEl = document.getElementById('code-snippet');
    const optionsContainer = document.getElementById('options-container');
    const timerDisplay = document.getElementById('timer-display');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const paletteGrid = document.getElementById('palette-grid');
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const markReviewBtn = document.getElementById('mark-review-btn');
    const clearResponseBtn = document.getElementById('clear-response-btn');
    const submitTestBtn = document.getElementById('submit-test-btn');
    
    const submitModal = document.getElementById('submit-modal');
    const cancelSubmitBtn = document.getElementById('cancel-submit-btn');
    const confirmSubmitBtn = document.getElementById('confirm-submit-btn');

    // --- 2. Load & Save Progress ---
    function loadSavedProgress() {
        const saved = window.StorageManager.loadProgress();
        if (saved) {
            answers = saved.answers || {};
            markedForReview = new Set(saved.markedForReview || []);
            timeLeft = saved.timeLeft || timeLeft;
            currentQuestionIndex = saved.currentIndex || 0;
        }
    }

    function saveCurrentProgress() {
        if (isSubmitted) return;
        window.StorageManager.saveProgress({
            answers: answers,
            markedForReview: Array.from(markedForReview),
            timeLeft: timeLeft,
            currentIndex: currentQuestionIndex
        });
    }

    // --- 3. Timer Logic ---
    function startTimer() {
        timerDisplay.textContent = window.UIUtils.formatTime(timeLeft);
        
        timerInterval = setInterval(() => {
            if (isSubmitted) return;
            
            timeLeft--;
            timerDisplay.textContent = window.UIUtils.formatTime(timeLeft);
            
            // Save progress every 10 seconds
            if (timeLeft % 10 === 0) {
                saveCurrentProgress();
            }

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                alert("Time is up! Your assessment will be submitted automatically.");
                submitAssessment(true); // Force submit
            }
        }, 1000);
    }

    // --- 4. Rendering Functions ---
    function renderQuestion() {
        const q = window.QUESTIONS[currentQuestionIndex];
        
        // 1. Update Meta Info
        qNumberEl.textContent = currentQuestionIndex + 1;
        qCategoryEl.textContent = q.category;
        
        qDifficultyEl.textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
        qDifficultyEl.className = `difficulty-badge ${q.difficulty}`;

        // 2. Update Question Text
        qTextEl.textContent = q.question;

        // 3. Code Snippet
        if (q.code && q.code.trim() !== "") {
            codeEl.textContent = q.code;
            codeContainer.classList.remove('hidden');
        } else {
            codeContainer.classList.add('hidden');
            codeEl.textContent = "";
        }

        // 4. Render Options
        optionsContainer.innerHTML = ''; 
        const optionLetters = ['A', 'B', 'C', 'D'];
        
        q.options.forEach((opt, index) => {
            const isSelected = answers[q.id] === index;
            
            const label = document.createElement('label');
            label.className = `option-label ${isSelected ? 'selected' : ''}`;
            
            label.innerHTML = `
                <input type="radio" name="q_option" value="${index}" class="option-input" ${isSelected ? 'checked' : ''}>
                <span class="option-text"><strong>${optionLetters[index]}.</strong> ${opt}</span>
            `;
            
            label.querySelector('input').addEventListener('change', () => {
                selectOption(q.id, index);
            });
            
            optionsContainer.appendChild(label);
        });

        // 5. Update Buttons state
        prevBtn.disabled = currentQuestionIndex === 0;
        
        if (currentQuestionIndex === totalQuestions - 1) {
            nextBtn.textContent = "Review & Submit"; 
        } else {
            nextBtn.innerHTML = "Save & Next →";
        }

        // 6. Update Mark for Review Button state
        if (markedForReview.has(q.id)) {
            markReviewBtn.classList.add('btn-primary'); 
            markReviewBtn.innerHTML = '<span class="icon">🚩</span> Marked for Review';
        } else {
            markReviewBtn.classList.remove('btn-primary');
            markReviewBtn.innerHTML = '<span class="icon">🚩</span> Mark for Review';
        }

        // 7. Update Progress & Palette
        updateProgress();
        renderPalette();
        
        // 8. Scroll to top
        window.UIUtils.scrollToTop();
    }

    function updateProgress() {
        const answeredCount = Object.keys(answers).length;
        const progressPercent = (answeredCount / totalQuestions) * 100;
        progressBarFill.style.width = `${progressPercent}%`;
    }

    function renderPalette() {
        paletteGrid.innerHTML = '';
        
        window.QUESTIONS.forEach((q, index) => {
            const btn = document.createElement('button');
            btn.className = 'palette-btn';
            btn.textContent = index + 1;
            
            const isCurrent = index === currentQuestionIndex;
            const isAnswered = answers[q.id] !== undefined;
            const isReview = markedForReview.has(q.id);

            if (isCurrent) btn.classList.add('current');
            
            if (isReview) {
                btn.classList.add('review');
            } else if (isAnswered) {
                btn.classList.add('answered');
            }

            btn.addEventListener('click', () => {
                currentQuestionIndex = index;
                renderQuestion();
            });

            paletteGrid.appendChild(btn);
        });
    }

    // --- 5. Interaction Logic ---
    function selectOption(questionId, optionIndex) {
        answers[questionId] = optionIndex;
        
        const labels = optionsContainer.querySelectorAll('.option-label');
        labels.forEach((lbl, idx) => {
            if (idx === optionIndex) {
                lbl.classList.add('selected');
            } else {
                lbl.classList.remove('selected');
            }
        });
        
        saveCurrentProgress();
        updateProgress();
        renderPalette();
    }

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderQuestion();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < totalQuestions - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            openSubmitModal();
        }
    });

    markReviewBtn.addEventListener('click', () => {
        const qId = window.QUESTIONS[currentQuestionIndex].id;
        if (markedForReview.has(qId)) {
            markedForReview.delete(qId);
        } else {
            markedForReview.add(qId);
        }
        saveCurrentProgress();
        renderQuestion();
    });

    clearResponseBtn.addEventListener('click', () => {
        const qId = window.QUESTIONS[currentQuestionIndex].id;
        delete answers[qId];
        
        const inputs = optionsContainer.querySelectorAll('input');
        inputs.forEach(inp => inp.checked = false);
        
        const labels = optionsContainer.querySelectorAll('.option-label');
        labels.forEach(lbl => lbl.classList.remove('selected'));

        saveCurrentProgress();
        updateProgress();
        renderPalette();
    });

    // --- 6. Submission Logic ---
    function openSubmitModal() {
        const answeredCount = Object.keys(answers).length;
        const reviewCount = markedForReview.size;
        const unansweredCount = totalQuestions - answeredCount;

        document.getElementById('modal-summary').innerHTML = `
            <div class="modal-summary-item">
                <span class="modal-summary-value">${answeredCount}</span>
                <span class="modal-summary-label">Answered</span>
            </div>
            <div class="modal-summary-item">
                <span class="modal-summary-value">${unansweredCount}</span>
                <span class="modal-summary-label">Unanswered</span>
            </div>
            <div class="modal-summary-item">
                <span class="modal-summary-value">${reviewCount}</span>
                <span class="modal-summary-label">For Review</span>
            </div>
        `;
        
        window.UIUtils.showModal('submit-modal');
    }

    submitTestBtn.addEventListener('click', openSubmitModal);
    cancelSubmitBtn.addEventListener('click', () => window.UIUtils.hideModal('submit-modal'));

    confirmSubmitBtn.addEventListener('click', () => {
        window.UIUtils.hideModal('submit-modal');
        submitAssessment(false);
    });

    function submitAssessment(isAutoSubmit = false) {
        isSubmitted = true;
        clearInterval(timerInterval);

        // 1. Calculate Score using ScoringEngine
        const evaluatedData = window.ScoringEngine.calculateResult(answers, window.QUESTIONS);

        // 2. Prepare Result Object
        const timeTaken = (window.CONFIG.DURATION_MINUTES * 60) - timeLeft;
        
        const resultData = {
            candidateName: window.CONFIG.CANDIDATE_NAME,
            assessmentTitle: window.CONFIG.ASSESSMENT_TITLE,
            score: evaluatedData.score,
            totalMarks: evaluatedData.totalMarks,
            correctCount: evaluatedData.correctCount,
            incorrectCount: evaluatedData.incorrectCount,
            unansweredCount: evaluatedData.unansweredCount,
            accuracy: evaluatedData.accuracy,
            timeTakenSeconds: timeTaken,
            timeTakenFormatted: window.UIUtils.formatTime(timeTaken),
            categoryStats: evaluatedData.categoryStats,
            responses: evaluatedData.responses,
            submittedAt: new Date().toISOString(),
            isAutoSubmitted: isAutoSubmit
        };

        // 3. Save Result & Cleanup
        window.StorageManager.saveResult(resultData);
        window.StorageManager.clearProgress();

        // 4. Redirect to Result Page
        window.location.href = 'result.html';
    }

    // --- 7. Window Events (Warning on refresh/exit) ---
    window.addEventListener('beforeunload', (e) => {
        if (!isSubmitted) {
            saveCurrentProgress();
            e.preventDefault();
            e.returnValue = ''; 
        }
    });

    // --- 8. Initialize App ---
    function init() {
        if (!window.QUESTIONS || window.QUESTIONS.length === 0) {
            alert("Error: Questions could not be loaded.");
            return;
        }

        loadSavedProgress();
        
        if (currentQuestionIndex >= totalQuestions) {
            currentQuestionIndex = 0;
        }

        renderQuestion();
        startTimer();
    }

    init();
});