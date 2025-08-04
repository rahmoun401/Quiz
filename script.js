// Quiz Application JavaScript

class QuizApp {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.timer = null;
        this.timeLeft = 30;
        this.selectedCategory = '';
        this.questions = [];
        this.isAnswered = false;
        this.userName = '';
        this.categoryChosen = false;
        
        this.initializeElements();
        this.bindEvents();
        this.loadQuestions();
    }

    initializeElements() {
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.questionText = document.getElementById('question-text');
        this.optionButtons = document.querySelectorAll('.option-btn');
        this.timerElement = document.getElementById('timer');
        this.scoreElement = document.getElementById('current-score');
        this.categoryElement = document.getElementById('current-category');
        this.progressFill = document.getElementById('progress-fill');
        this.finalScoreElement = document.getElementById('final-score');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.percentageElement = document.getElementById('percentage');
        this.performanceMessageElement = document.getElementById('performance-message');
        this.userGreetingElement = document.getElementById('user-greeting');
        this.correctSound = document.getElementById('correct-sound');
        this.wrongSound = document.getElementById('wrong-sound');
        this.nameInput = document.getElementById('user-name');
        this.startQuizBtn = document.getElementById('start-quiz-btn');
        this.categoryBtns = document.querySelectorAll('.category-btn');
    }

    bindEvents() {
        // Name input validation
        this.nameInput.addEventListener('input', () => {
            this.userName = this.nameInput.value.trim();
            this.updateStartButtonState();
        });

        // Category selection
        this.categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectedCategory = e.target.dataset.category;
                this.categoryBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                this.categoryChosen = true;
                this.updateStartButtonState();
            });
        });

        // Start quiz button
        this.startQuizBtn.addEventListener('click', () => {
            if (this.userName && this.selectedCategory) {
                this.startQuiz();
            }
        });

        // Option selection
        this.optionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (!this.isAnswered) {
                    this.selectAnswer(parseInt(e.target.dataset.index));
                }
            });
        });

        // Restart button
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartQuiz();
        });
    }

    updateStartButtonState() {
        if (this.userName && this.categoryChosen) {
            this.startQuizBtn.disabled = false;
        } else {
            this.startQuizBtn.disabled = true;
        }
    }

    loadQuestions() {
        this.questions = {
            religious: [
                {
                    question: "ما هو أول شهر في التقويم الهجري؟",
                    options: ["محرم", "صفر", "ربيع الأول", "جمادى الأولى"],
                    correct: 0
                },
                {
                    question: "كم عدد أركان الإسلام؟",
                    options: ["4", "5", "6", "7"],
                    correct: 1
                },
                {
                    question: "ما هي أول آية نزلت من القرآن الكريم؟",
                    options: ["اقرأ باسم ربك الذي خلق", "بسم الله الرحمن الرحيم", "الحمد لله رب العالمين", "قل هو الله أحد"],
                    correct: 0
                },
                {
                    question: "ما هو اسم والد النبي محمد صلى الله عليه وسلم؟",
                    options: ["عبد الله", "أبو طالب", "عبد المطلب", "حمزة"],
                    correct: 0
                },
                {
                    question: "كم عدد سور القرآن الكريم؟",
                    options: ["112", "113", "114", "115"],
                    correct: 2
                }
            ],
            sports: [
                {
                    question: "كم عدد اللاعبين في فريق كرة القدم؟",
                    options: ["10", "11", "12", "13"],
                    correct: 1
                },
                {
                    question: "ما هي اللعبة التي تسمى 'الرياضة الملكية'؟",
                    options: ["التنس", "الجولف", "البولو", "السباحة"],
                    correct: 1
                },
                {
                    question: "كم دقيقة تستغرق مباراة كرة القدم؟",
                    options: ["80", "85", "90", "95"],
                    correct: 2
                },
                {
                    question: "ما هو أطول سباق في الألعاب الأولمبية؟",
                    options: ["الماراثون", "المشي 50 كم", "السباق الثلاثي", "السباحة لمسافات طويلة"],
                    correct: 1
                },
                {
                    question: "في أي رياضة يتم استخدام 'الطاولة الخضراء'؟",
                    options: ["البلياردو", "التنس", "الطاولة", "الجولف"],
                    correct: 0
                }
            ],
            general: [
                {
                    question: "ما هي عاصمة اليابان؟",
                    options: ["طوكيو", "أوساكا", "كيوتو", "يوكوهاما"],
                    correct: 0
                },
                {
                    question: "كم عدد الكواكب في المجموعة الشمسية؟",
                    options: ["7", "8", "9", "10"],
                    correct: 1
                },
                {
                    question: "ما هو أكبر محيط في العالم؟",
                    options: ["الأطلسي", "الهندي", "الهادئ", "المتجمد الشمالي"],
                    correct: 2
                },
                {
                    question: "ما هو العنصر الكيميائي الأكثر وفرة في القشرة الأرضية؟",
                    options: ["الحديد", "الأكسجين", "السيليكون", "الألمنيوم"],
                    correct: 1
                },
                {
                    question: "في أي عام تأسست المملكة العربية السعودية؟",
                    options: ["1925", "1930", "1932", "1935"],
                    correct: 2
                }
            ]
        };
    }

    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.isAnswered = false;
        this.scoreElement.textContent = 0;
        this.categoryBtns.forEach(b => b.classList.remove('selected'));
        this.nameInput.value = '';
        this.categoryChosen = false;
        this.updateStartButtonState();
        
        // Update category display
        const categoryNames = {
            religious: 'دينية',
            sports: 'رياضية',
            general: 'ثقافة عامة'
        };
        this.categoryElement.textContent = `الفئة: ${categoryNames[this.selectedCategory]}`;
        
        this.showScreen('quiz');
        this.displayQuestion();
        this.startTimer();
    }

    showScreen(screenName) {
        // Hide all screens
        this.startScreen.classList.remove('active');
        this.quizScreen.classList.remove('active');
        this.resultsScreen.classList.remove('active');
        
        // Show selected screen
        switch(screenName) {
            case 'start':
                this.startScreen.classList.add('active');
                break;
            case 'quiz':
                this.quizScreen.classList.add('active');
                break;
            case 'results':
                this.resultsScreen.classList.add('active');
                break;
        }
    }

    displayQuestion() {
        const question = this.questions[this.selectedCategory][this.currentQuestion];
        this.questionText.textContent = question.question;
        
        this.optionButtons.forEach((btn, index) => {
            btn.textContent = question.options[index];
            btn.className = 'option-btn';
        });
        
        this.updateProgress();
        this.isAnswered = false;
    }

    selectAnswer(selectedIndex) {
        if (this.isAnswered) return;
        
        this.isAnswered = true;
        const question = this.questions[this.selectedCategory][this.currentQuestion];
        const isCorrect = selectedIndex === question.correct;
        
        // Play sound
        if (isCorrect) {
            this.playSound(this.correctSound);
            this.score++;
        } else {
            this.playSound(this.wrongSound);
        }
        
        // Update score display
        this.scoreElement.textContent = this.score;
        
        // Show correct/incorrect styling
        this.optionButtons.forEach((btn, index) => {
            btn.classList.add('disabled');
            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // Move to next question after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 2000);
    }

    playSound(audioElement) {
        try {
            audioElement.currentTime = 0;
            audioElement.play().catch(() => {
                // fallback if browser blocks audio
                // Optionally, show a visual cue
            });
        } catch (e) {
            // fallback if audio cannot play
        }
    }

    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions[this.selectedCategory].length) {
            this.displayQuestion();
            this.resetTimer();
        } else {
            this.endQuiz();
        }
    }

    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    resetTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }

    updateTimerDisplay() {
        this.timerElement.textContent = this.timeLeft;
        
        // Change color when time is running low
        if (this.timeLeft <= 10) {
            this.timerElement.style.color = '#ff4444';
        } else {
            this.timerElement.style.color = '#fff';
        }
    }

    timeUp() {
        clearInterval(this.timer);
        if (!this.isAnswered) {
            this.playSound(this.wrongSound);
            this.isAnswered = true;
            
            // Show correct answer
            const question = this.questions[this.selectedCategory][this.currentQuestion];
            this.optionButtons[question.correct].classList.add('correct');
            
            this.optionButtons.forEach(btn => {
                btn.classList.add('disabled');
            });
            
            setTimeout(() => {
                this.nextQuestion();
            }, 2000);
        }
    }

    updateProgress() {
        const progress = (this.currentQuestion / this.questions[this.selectedCategory].length) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    endQuiz() {
        clearInterval(this.timer);
        this.showResults();
    }

    showResults() {
        const totalQuestions = this.questions[this.selectedCategory].length;
        const percentage = Math.round((this.score / totalQuestions) * 100);
        
        this.finalScoreElement.textContent = this.score;
        this.totalQuestionsElement.textContent = totalQuestions;
        this.percentageElement.textContent = `${percentage}%`;
        
        // Set performance message
        let message = '';
        if (percentage >= 90) {
            message = 'أداء ممتاز! 🎉';
        } else if (percentage >= 70) {
            message = 'أداء جيد جداً! 👍';
        } else if (percentage >= 50) {
            message = 'أداء جيد! 😊';
        } else {
            message = 'حاول مرة أخرى! 💪';
        }
        this.performanceMessageElement.textContent = message;
        // Personalized greeting
        this.userGreetingElement.textContent = `أحسنت يا ${this.userName}! نتيجتك: ${this.score} من ${totalQuestions}`;
        this.showScreen('results');
    }

    restartQuiz() {
        this.showScreen('start');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
}); 