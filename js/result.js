/**
 * PROJECT INDIRA - RESULT PAGE LOGIC (result.js)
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
    document.getElementById('score-value').textContent = resultData.score;
    
    // Accuracy Ring Animation
    const accuracyRing = document.getElementById('accuracy-ring');
    const accuracyValue = document.getElementById('accuracy-value');
    const accuracy = parseFloat(resultData.accuracy);
    
    // Animate the number
    animateValue(accuracyValue, 0, accuracy, 1500, "%");
    
    // Animate the ring (Stroke Dasharray = 251.2)
    setTimeout(() => {
        const offset = 251.2 - (251.2 * accuracy) / 100;
        accuracyRing.style.strokeDashoffset = offset;
    }, 100);

    // Submission Date
    const submittedDate = new Date(resultData.submittedAt);
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('submission-date').textContent = `Submitted on: ${submittedDate.toLocaleDateString('en-US', options)}`;

    // 3. Populate Quick Stats
    document.getElementById('correct-count').textContent = resultData.correctCount;
    document.getElementById('incorrect-count').textContent = resultData.incorrectCount;
    document.getElementById('unanswered-count').textContent = resultData.unansweredCount;
    document.getElementById('time-taken').textContent = resultData.timeTakenFormatted;

    // 4. Populate Category Performance
    const categoryGrid = document.getElementById('category-grid');
    categoryGrid.innerHTML = '';
    
    for (const [category, stats] of Object.entries(resultData.categoryStats)) {
        const percentage = Math.round((stats.correct / stats.total) * 100);
        
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-header">
                <span class="category-name">${category}</span>
                <span class="category-score">${stats.correct} / ${stats.total}</span>
            </div>
            <div class="category-bar-bg">
                <div class="category-bar-fill" style="width: 0%;"></div>
            </div>
        `;
        categoryGrid.appendChild(card);

        // Animate the bar
        setTimeout(() => {
            card.querySelector('.category-bar-fill').style.width = `${percentage}%`;
        }, 200);
    }

    // 5. Populate Detailed Review
    const reviewContainer = document.getElementById('review-container');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const optionLetters = ['A', 'B', 'C', 'D'];

    function renderReviews(filter = 'all') {
        reviewContainer.innerHTML = '';
        
        resultData.responses.forEach((res, index) => {
            // Determine status
            let status = 'unanswered';
            if (res.selectedOption !== null) {
                status = (res.selectedOption === res.correctAnswer) ? 'correct' : 'incorrect';
            }

            // Apply filter
            if (filter !== 'all' && status !== filter) return;

            // Create Review Item
            const item = document.createElement('div');
            item.className = `review-item ${status}`;

            // Header
            let statusText = status.charAt(0).toUpperCase() + status.slice(1);
            if (status === 'unanswered') statusText = 'Not Attempted';

            // Options HTML generation
            let optionsHtml = '';
            res.options.forEach((opt, i) => {
                let optClass = 'review-option';
                let icon = '';
                
                if (i === res.correctAnswer) {
                    optClass += ' is-correct';
                    icon = ' ✅';
                } else if (i === res.selectedOption && res.selectedOption !== res.correctAnswer) {
                    optClass += ' is-selected-wrong';
                    icon = ' ❌';
                }
                
                optionsHtml += `<div class="${optClass}"><strong>${optionLetters[i]}.</strong> ${opt}${icon}</div>`;
            });

            // Code HTML generation (if exists)
            let codeHtml = '';
            if (res.code && res.code.trim() !== "") {
                codeHtml = `<pre class="review-code"><code>${escapeHtml(res.code)}</code></pre>`;
            }

            // Build full HTML
            item.innerHTML = `
                <div class="review-item-header">
                    <span class="review-q-title">Q${index + 1}. ${res.question}</span>
                    <span class="review-status-badge status-${status}">${statusText}</span>
                </div>
                ${codeHtml}
                <div class="review-options">
                    ${optionsHtml}
                </div>
                <div class="review-explanation">
                    <strong>Explanation:</strong>
                    ${res.explanation}
                </div>
            `;

            reviewContainer.appendChild(item);
        });

        // Show empty message if no items match filter
        if (reviewContainer.children.length === 0) {
            reviewContainer.innerHTML = `<p class="text-muted text-center" style="padding: 2rem;">No questions match this filter.</p>`;
        }
    }

    // Initial render
    renderReviews('all');

    // Filter Button Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            // Render with filter
            renderReviews(e.target.dataset.filter);
        });
    });

    // 6. Supabase Save (Background task)
    // Hum candidate ko wait nahi karayenge. Data background mein save hoga.
    if (window.SupabaseClient) {
        window.SupabaseClient.saveResult(resultData).then(success => {
            if (success) {
                console.log("Result successfully saved to database.");
            }
        });
    }

    // 7. Finish Button Logic
    document.getElementById('finish-btn').addEventListener('click', (e) => {
        // Clear result from storage to prevent re-viewing without new test
        window.StorageManager.clearResult();
        // Let the default link behavior (href="index.html") happen
    });

    // --- Helper Functions ---

    // Utility to escape HTML for code snippets
    function escapeHtml(unsafe) {
        return unsafe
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