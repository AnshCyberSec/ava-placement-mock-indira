/**
 * PROJECT INDIRA - RESULT PAGE LOGIC (result.js)
 * Updated for 60-Question Challenging Question Bank
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Load Result Data
    const resultData = window.StorageManager.loadResult();

    if (!resultData) {
        alert("No result found. Redirecting to home page.");
        window.location.href = 'index.html';
        return;
    }

    // 2. Populate Hero Section
    const scoreEl = document.getElementById('score-value');
    if (scoreEl) scoreEl.textContent = resultData.score ?? 0;

    // Accuracy Ring Animation
    const accuracyRing = document.getElementById('accuracy-ring');
    const accuracyValue = document.getElementById('accuracy-value');
    const accuracy = parseFloat(resultData.accuracy) || 0;

    // Animate the number
    if (accuracyValue) {
        animateValue(accuracyValue, 0, accuracy, 1500, "%");
    }

    // Animate the ring (circumference = 2 * π * 40 ≈ 251.2)
    if (accuracyRing) {
        const circumference = 251.2;
        // Reset first so animation always plays
        accuracyRing.style.strokeDasharray = circumference;
        accuracyRing.style.strokeDashoffset = circumference;
        setTimeout(() => {
            const offset = circumference - (circumference * accuracy) / 100;
            accuracyRing.style.strokeDashoffset = offset;
        }, 100);
    }

    // Submission Date
    const submissionDateEl = document.getElementById('submission-date');
    if (submissionDateEl && resultData.submittedAt) {
        const submittedDate = new Date(resultData.submittedAt);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        submissionDateEl.textContent =
            `Submitted on: ${submittedDate.toLocaleDateString('en-US', options)}`;
    }

    // 3. Populate Quick Stats
    setText('correct-count', resultData.correctCount ?? 0);
    setText('incorrect-count', resultData.incorrectCount ?? 0);
    setText('unanswered-count', resultData.unansweredCount ?? 0);
    setText('time-taken', resultData.timeTakenFormatted ?? '00:00');

    // 4. Populate Category Performance
    const categoryGrid = document.getElementById('category-grid');
    if (categoryGrid) {
        categoryGrid.innerHTML = '';

        const categoryStats = resultData.categoryStats || {};
        const entries = Object.entries(categoryStats);

        if (entries.length === 0) {
            categoryGrid.innerHTML =
                `<p class="text-muted text-center" style="padding: 1rem;">No category data available.</p>`;
        }

        entries.forEach(([category, stats]) => {
            const total = stats.total || 0;
            const correct = stats.correct || 0;
            const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

            const card = document.createElement('div');
            card.className = 'category-card';
            card.innerHTML = `
                <div class="category-header">
                    <span class="category-name">${escapeHtml(category)}</span>
                    <span class="category-score">${correct} / ${total}</span>
                </div>
                <div class="category-bar-bg">
                    <div class="category-bar-fill" style="width: 0%;"></div>
                </div>
            `;
            categoryGrid.appendChild(card);

            // Animate the bar
            setTimeout(() => {
                const fill = card.querySelector('.category-bar-fill');
                if (fill) fill.style.width = `${percentage}%`;
            }, 200);
        });
    }

    // 5. Populate Detailed Review
    const reviewContainer = document.getElementById('review-container');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F'];

    function renderReviews(filter = 'all') {
        if (!reviewContainer) return;

        reviewContainer.innerHTML = '';

        const responses = resultData.responses || [];

        responses.forEach((res, index) => {
            // Determine status
            let status = 'unanswered';
            if (res.selectedOption !== null && res.selectedOption !== undefined) {
                status = (res.selectedOption === res.correctAnswer)
                    ? 'correct'
                    : 'incorrect';
            }

            // Apply filter
            if (filter !== 'all' && status !== filter) return;

            // Create Review Item
            const item = document.createElement('div');
            item.className = `review-item ${status}`;

            // Status text
            let statusText = status.charAt(0).toUpperCase() + status.slice(1);
            if (status === 'unanswered') statusText = 'Not Attempted';

            // Options HTML generation
            let optionsHtml = '';
            (res.options || []).forEach((opt, i) => {
                let optClass = 'review-option';
                let icon = '';

                if (i === res.correctAnswer) {
                    optClass += ' is-correct';
                    icon = ' ✅';
                } else if (
                    i === res.selectedOption &&
                    res.selectedOption !== res.correctAnswer
                ) {
                    optClass += ' is-selected-wrong';
                    icon = ' ❌';
                }

                optionsHtml +=
                    `<div class="${optClass}"><strong>${optionLetters[i] || '?'}.</strong> ${escapeHtml(opt)}${icon}</div>`;
            });

            // Code HTML generation (if exists)
            let codeHtml = '';
            if (res.code && res.code.trim() !== '') {
                codeHtml = `<pre class="review-code"><code>${escapeHtml(res.code)}</code></pre>`;
            }

            // Build full HTML
            item.innerHTML = `
                <div class="review-item-header">
                    <span class="review-q-title">Q${index + 1}. ${escapeHtml(res.question)}</span>
                    <span class="review-status-badge status-${status}">${statusText}</span>
                </div>
                ${codeHtml}
                <div class="review-options">
                    ${optionsHtml}
                </div>
                <div class="review-explanation">
                    <strong>Explanation:</strong>
                    ${escapeHtml(res.explanation || '')}
                </div>
            `;

            reviewContainer.appendChild(item);
        });

        // Show empty message if no items match filter
        if (reviewContainer.children.length === 0) {
            reviewContainer.innerHTML =
                `<p class="text-muted text-center" style="padding: 2rem;">No questions match this filter.</p>`;
        }
    }

    // Initial render
    renderReviews('all');

    // Filter Button Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            renderReviews(e.currentTarget.dataset.filter || 'all');
        });
    });

    // 6. Supabase Save (Background task)
    // Candidate ko wait nahi karayenge. Data background mein save hoga.
    if (window.SupabaseClient && typeof window.SupabaseClient.saveResult === 'function') {
        window.SupabaseClient.saveResult(resultData).then(success => {
            if (success) {
                console.log("Result successfully saved to database.");
            }
        });
    }

    // 7. Finish Button Logic
    const finishBtn = document.getElementById('finish-btn');
    if (finishBtn) {
        finishBtn.addEventListener('click', () => {
            // Clear result from storage to prevent re-viewing without new test
            window.StorageManager.clearResult();
            // Default link behavior (href="index.html") will proceed
        });
    }

    // --- Helper Functions ---

    // Safely set text content of an element by ID
    function setText(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    }

    // Utility to escape HTML for code snippets / text
    function escapeHtml(unsafe) {
        if (unsafe === null || unsafe === undefined) return '';
        return String(unsafe)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Utility to animate number (e.g., 0 to 85)
    function animateValue(obj, start, end, duration, suffix = "") {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
