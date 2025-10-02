document.addEventListener('DOMContentLoaded', () => {
    const quizForm = document.getElementById('quiz-form');
    const submitButton = document.getElementById('submit-quiz');
    const resultsDiv = document.getElementById('results');
    const scoreSpan = document.getElementById('score');
    const feedbackDiv = document.getElementById('feedback');

    // Define the quiz questions (English Only)
    const questions = [
        // Multiple Choice Questions (Q1-Q3)
        {
            type: 'mcq',
            question: "Which two essential components must a strong Topic Sentence contain (Step 2)?",
            options: [
                "A transition and a concluding thought.",
                "The topic and a controlling idea.",
                "A statistic and a personal anecdote.",
                "A paraphrase and a short quotation."
            ],
            answer: "The topic and a controlling idea."
        },
        {
            type: 'mcq',
            question: "Which step primarily involves providing facts, details, statistics, and examples to support your main point?",
            options: [
                "Step 1: Decide the Topic",
                "Step 2: Develop a Topic Sentence",
                "Step 3: Demonstrate Your Point",
                "Step 4: Conclude"
            ],
            answer: "Step 3: Demonstrate Your Point"
        },
        {
            type: 'mcq',
            question: "In Step 5, checking for 'Unity' specifically means ensuring:",
            options: [
                "The sentences connect smoothly using transition words.",
                "The paragraph develops the topic and supports the thesis.",
                "All sentences are relevant to the main topic and none are irrelevant.",
                "The paragraph is exactly five sentences long."
            ],
            answer: "All sentences are relevant to the main topic and none are irrelevant."
        },
        // True/False Questions (Q4-Q5)
        {
            type: 'tf',
            question: "The Concluding Sentence should introduce a new piece of evidence or a new, related idea to extend the discussion.",
            answer: false
        },
        {
            type: 'tf',
            question: "When deciding your topic (Step 1), you should note down any key terms from the writing prompt to use in your response.",
            answer: true
        },
        // Fill-in-the-Blank Questions (Q6-Q7)
        {
            type: 'fib',
            question: "A concluding sentence often uses linking words such as 'therefore', 'thus', or '__________' to indicate a final thought.",
            answer: "resulting" // Common answer from the text. Accept 'consequently' as well if needed.
        },
        {
            type: 'fib',
            question: "The specific direction or message you want to convey about the topic is called the ___________ idea.",
            answer: "controlling"
        }
    ];

    // Function to render the quiz interface
    function renderQuiz() {
        questions.forEach((q, index) => {
            const qNumber = index + 1;
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question';
            questionDiv.innerHTML = `<p>${qNumber}. ${q.question}</p>`;

            if (q.type === 'mcq' || q.type === 'tf') {
                const optionsList = q.type === 'mcq' ? q.options : ["True", "False"];
                
                optionsList.forEach((optionText, i) => {
                    const optionValue = q.type === 'tf' ? (optionText === "True" ? "true" : "false") : optionText;
                    const optionId = `q${qNumber}o${i}`;
                    
                    questionDiv.innerHTML += `
                        <label for="${optionId}" class="option-label">
                            <input type="radio" id="${optionId}" name="q${qNumber}" value="${optionValue}">
                            ${optionText}
                        </label>`;
                });

            } else if (q.type === 'fib') {
                questionDiv.innerHTML += `
                    <input type="text" name="q${qNumber}" id="q${qNumber}" placeholder="Type your answer here">`;
            }

            quizForm.appendChild(questionDiv);
        });
    }

    // Function to calculate and display results
    function showResults(event) {
        event.preventDefault();

        let score = 0;
        feedbackDiv.innerHTML = ''; // Clear previous feedback

        questions.forEach((q, index) => {
            const qNumber = index + 1;
            let isCorrect = false;
            let userAnswer = '';
            const questionElement = document.querySelector(`.question:nth-child(${qNumber})`);
            
            // Clear previous feedback classes on all options/inputs
            questionElement.querySelectorAll('.option-label').forEach(label => {
                label.classList.remove('correct-feedback', 'incorrect-feedback');
            });
            const inputField = questionElement.querySelector('input[type="text"]');
            if (inputField) {
                inputField.classList.remove('correct-feedback', 'incorrect-feedback');
            }

            // ==============================================
            // Handle Multiple Choice / True/False
            // ==============================================
            if (q.type === 'mcq' || q.type === 'tf') {
                const selectedOption = quizForm.querySelector(`input[name="q${qNumber}"]:checked`);
                if (selectedOption) {
                    userAnswer = selectedOption.value;
                    const correctAnswerValue = String(q.answer).toLowerCase();
                    const userAnswerValue = String(userAnswer).toLowerCase();
                    
                    if (userAnswerValue === correctAnswerValue) {
                        isCorrect = true;
                    }

                    // Apply feedback to ALL option labels
                    questionElement.querySelectorAll('.option-label').forEach(label => {
                        const input = label.querySelector('input');
                        const inputValue = String(input.value).toLowerCase();

                        if (inputValue === correctAnswerValue) {
                            label.classList.add('correct-feedback'); // Highlight correct answer
                        } else if (input === selectedOption && !isCorrect) {
                            label.classList.add('incorrect-feedback'); // Highlight user's wrong choice
                        }
                    });

                } else {
                    userAnswer = "No answer provided";
                }
            
            // ==============================================
            // Handle Fill-in-the-Blank
            // ==============================================
            } else if (q.type === 'fib') {
                userAnswer = inputField ? inputField.value.trim() : "";
                
                // Define acceptable answers (case-insensitive)
                let correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];
                if (q.answer === "resulting") { 
                    correctAnswers.push("consequently"); // Accept both for Q6
                }
                
                const normalizedUserAnswer = userAnswer.toLowerCase();
                isCorrect = correctAnswers.some(ans => normalizedUserAnswer === ans.toLowerCase());

                // Style the input based on correctness
                if (inputField) {
                    if (isCorrect) {
                        inputField.classList.add('correct-feedback');
                    } else if (userAnswer !== "") {
                        inputField.classList.add('incorrect-feedback');
                    }
                }
            }

            if (isCorrect) {
                score++;
            }

            // Generate detailed feedback for the results section
            const feedbackItem = document.createElement('p');
            const correctnessClass = isCorrect ? 'correct-answer' : 'wrong-answer';
            
            let feedbackText = `<strong>Q${qNumber}:</strong> `;
            feedbackText += `<span class="${correctnessClass}">${isCorrect ? 'Correct!' : 'Wrong.'}</span>`;
            
            // Show correct answer only if the user was wrong
            if (!isCorrect) {
                feedbackText += ` The correct answer was: <strong>${q.answer}</strong>.`;
            }
            
            feedbackDiv.appendChild(feedbackItem).innerHTML = feedbackText;
        });

        // Display final score and make results visible
        scoreSpan.textContent = `${score} / ${questions.length}`;
        resultsDiv.classList.remove('results-hidden');
    }

    // Initialize the quiz and attach the event listener
    renderQuiz();
    submitButton.addEventListener('click', showResults);
});