const questions = [
    {
        question: "Quel accessoire les filles portent souvent au poignet pour connaître l’heure ?",
        answers: [
            "Chapeau",
            "Montre",
            "Collier"
        ],
        correct: 1
    },
    {
        question: "Quelle pièce de vêtement est souvent portée avec une jupe ou un pantalon ?",
        answers: [
            "T-shirt",
            "Casque",
            "Écharpe"
        ],
        correct: 0
    },
    {
        question: "Les chaussures avec un talon sont appelées :",
        answers: [
            "Sneakers",
            "Bottes",
            "Talons hauts"
        ],
        correct: 2
    },
    {
        question: "Quel accessoire complète souvent une tenue en hiver ?",
        answers: [
            "Écharpe",
            "Lunettes de soleil",
            "Bracelet"
        ],
        correct: 0
    },
    {
        question: "Quel type de sac est souvent utilisé pour sortir le soir ?",
        answers: [
            "Sac à dos",
            "Pochette",
            "Sac de sport"
        ],
        correct: 1
    },
    {
        question: "Quel vêtement est typiquement porté pour aller à la plage ?",
        answers: [
            "Maillot de bain",
            "Manteau",
            "Jean"
        ],
        correct: 0
    },
    {
        question: "Quel accessoire de tête est souvent porté pour se protéger du soleil ?",
        answers: [
            "Chapeau",
            "Gants",
            "Collier"
        ],
        correct: 0
    },
    {
        question: "Quel type de vêtement se porte souvent en hiver pour avoir chaud ?",
        answers: [
            "Pull",
            "Robe d’été",
            "Short"
        ],
        correct: 0
    },
    {
        question: "Quel accessoire est utilisé pour embellir les cheveux ?",
        answers: [
            "Barrette",
            "Chapeau",
            "Sac"
        ],
        correct: 0
    },
    {
        question: "Quel type de chaussure est souvent porté pour le sport ?",
        answers: [
            "Sneakers",
            "Talons hauts",
            "Bottes"
        ],
        correct: 0
    }
];

const quiz = document.querySelector('#quiz');
const scoreMessage = document.querySelector('#score');
let correctAnswers = 0;
let selectedAnswers = Array(questions.length).fill(null);

if (!scoreMessage) {
    console.error('Error: #score element not found in the DOM');
}

if (!quiz) {
    console.error('Error: #quiz element not found in the DOM');
}

// Render questions and answers dynamically
questions.forEach((item, index) => {
    const quizItem = document.createElement('div');
    quizItem.className = 'quiz-item';

    const questionTitle = document.createElement('h3');
    questionTitle.textContent = item.question;
    quizItem.appendChild(questionTitle);

    const answerList = document.createElement('dl');
    item.answers.forEach((answer, idx) => {
        const option = document.createElement('dt');

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `question-${index}`;
        radio.value = idx;

        radio.addEventListener('change', () => {
            selectedAnswers[index] = parseInt(radio.value);
            checkAnswersFilled(); 
        });

        const label = document.createElement('span');
        label.textContent = answer;

        option.appendChild(radio);
        option.appendChild(label);
        answerList.appendChild(option);
    });

    quizItem.appendChild(answerList);
    quiz.appendChild(quizItem);
});

const finishButton = document.createElement('button');
finishButton.textContent = 'Terminer le quiz';
finishButton.style.marginTop = '20px';
finishButton.disabled = true;

finishButton.addEventListener('click', () => {

    const allAnswered = selectedAnswers.every(answer => answer !== null);

    if (allAnswered) {

        correctAnswers = 0;
        selectedAnswers.forEach((answer, index) => {
            if (answer === questions[index].correct) {
                correctAnswers++;
            }
        });

        if (correctAnswers <= 5) {
            scoreMessage.style.color = 'red';
        } else {
            scoreMessage.style.color = 'green';    
        }

        if (scoreMessage) {
            scoreMessage.style.visibility = 'visible';
            scoreMessage.textContent = `Votre score est : ${correctAnswers} / ${questions.length}`;
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } else {
        if (scoreMessage) {
            scoreMessage.style.visibility = 'visible';
            scoreMessage.textContent = 'Veuillez remplir toutes les questions avant de terminer.';
        }
    }

    const quizItems = document.querySelectorAll('.quiz-item');
    quizItems.forEach(item => {
        item.style.filter = 'blur(8px)';
    });

    finishButton.disabled = true;
});

const checkAnswersFilled = () => {
    const allAnswered = selectedAnswers.every(answer => answer !== null); 
    finishButton.disabled = !allAnswered;
};

quiz.appendChild(finishButton);
