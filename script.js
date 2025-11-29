   // --- Core Data and Logic ---

        // 1. Even Numbers Count
        const EvenNumbersData = [2, 7, 11, 4, 1, 9, 10, 8, 3, 6];
        function countEvenNumbers(arr) {
            return arr.filter(n => n % 2 === 0).length;
        }

        // 2. 5-Star Rating
        const RatingsData = [5, 4, 5, 3, 5, 4, 2];
        const TargetRating = 5;
        function countSpecificRating(ratings, targetRating) {
            return ratings.filter(rating => rating === targetRating).length;
        }

        // 3. Duplicate Remover Tool
        const DuplicateData = [10, 20, 30, 10, 40, 50, 20, 60, 30, 40, 10, 70];
        function removeDuplicates(arr) {
            return [...new Set(arr)];
        }
        
        // 4. Fever Check Utility
        const temperatures = [98.4, 101.1, 99.0, 102.5, 100.1];
        const FEVER_THRESHOLD = 100.4;
        function checkFever(temp) {
            return temp > FEVER_THRESHOLD ? "Fever" : "Normal";
        }

        // --- Dynamic Display Function ---
        const resultsContainer = document.getElementById('results-container');
        const initialMessage = document.getElementById('initial-message');

        function runTask(taskId) {
            let outputHTML = '';
            
            // Hide the initial message once a task is run
            if (initialMessage) {
                initialMessage.style.display = 'none';
            }

            // Generate HTML based on the selected task
            if (taskId === 'even-count') {
                const count = countEvenNumbers(EvenNumbersData);
                outputHTML = `
                    <h3 class="result-heading"><i class="fas fa-calculator me-2"></i> Even Numbers Count</h3>
                    <p><strong>Input Array:</strong> <code class="results-code">${JSON.stringify(EvenNumbersData)}</code></p>
                    <p class="h4 mt-4">Total Even Numbers Found: 
                        <span class="badge bg-primary fs-3">${count}</span>
                    </p>
                `;

            } else if (taskId === 'star-rating') {
                const count = countSpecificRating(RatingsData, TargetRating);
                outputHTML = `
                    <h3 class="result-heading"><i class="fas fa-star me-2"></i> 5-Star Rating Counter</h3>
                    <p><strong>Driver's Ratings:</strong> <code class="results-code">${JSON.stringify(RatingsData)}</code></p>
                    <p class="h4 mt-4">Total 5-Star Ratings: 
                        <span class="badge bg-success fs-3">${count}</span>
                    </p>
                `;

            } else if (taskId === 'duplicate-remover') {
                const uniqueResult = removeDuplicates(DuplicateData);
                outputHTML = `
                    <h3 class="result-heading"><i class="fas fa-trash me-2"></i> Duplicate Remover Tool</h3>
                    <p><strong>Original Array:</strong> <code class="results-code">${JSON.stringify(DuplicateData)}</code></p>
                    <p><strong>Unique Elements:</strong> <code class="results-code">${JSON.stringify(uniqueResult)}</code></p>
                `;

            } else if (taskId === 'fever-check') {
                let listItems = temperatures.map(temp => {
                    const status = checkFever(temp);
                    const badgeClass = status === 'Fever' ? 'bg-danger' : 'bg-success';

                    return `
                        <li class="list-group-item d-flex justify-content-between align-items-center bg-dark text-white border-secondary">
                            <span class="fw-bold">${temp}°F</span>
                            <span class="text-muted mx-3">→</span>
                            <span class="badge ${badgeClass} rounded-pill p-2 fs-6">${status}</span>
                        </li>
                    `;
                }).join('');

                outputHTML = `
                    <h3 class="result-heading"><i class="fas fa-thermometer-half me-2"></i> Fever Check Utility</h3>
                    <p><strong>Rule:</strong> Temp > ${FEVER_THRESHOLD}°F $\to$ Fever</p>
                    <ul class="list-group mt-3">${listItems}</ul>
                `;
            }

            // Update the results container with the generated HTML
            resultsContainer.innerHTML = outputHTML;
        }

        // --- Download Function ---
        function downloadHTML() {
            // Get the entire HTML content of the document
            const htmlContent = document.documentElement.outerHTML;
            
            // Create a Blob with the HTML content
            const blob = new Blob([htmlContent], { type: 'text/html' });
            
            // Create a temporary anchor element
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'abk_js_dashboard.html'; // Set the download file name
            
            // Trigger the download
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            
            // Optional: Alert the user
            alert('Your HTML file (abk_js_dashboard.html) has been downloaded!');
        }