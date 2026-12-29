const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

const totalQuestions = questions.length;
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');
const progressFillEl = document.getElementById('progress-fill');
const quizPanelEl = document.getElementById('quiz-panel');
const resultsPanelEl = document.getElementById('results-panel');
const resultMessageEl = document.getElementById('result-message');
const correctCountEl = document.getElementById('correct-count');
const incorrectCountEl = document.getElementById('incorrect-count');
const restartBtn = document.getElementById('restart');

let index = 0;
let score = 0;
let answered = false;

function setFeedback(text, type = '') {
  feedbackEl.textContent = text;
  feedbackEl.className = 'feedback';
  if (type) {
    feedbackEl.classList.add(`feedback--${type}`);
  }
}

function getCompletionMessage(finalScore) {
  if (finalScore === totalQuestions) {
    return 'Great work! You answered every question correctly.';
  }
  if (finalScore >= 2) {
    return 'Good job! You got most of the questions right.';
  }
  if (finalScore === 1) {
    return 'Nice try! Review the basics and give it another go.';
  }
  return 'Keep practicing! Reviewing the fundamentals will help you improve.';
}

function showResults() {
  const incorrect = totalQuestions - score;

  quizPanelEl.hidden = true;
  resultsPanelEl.hidden = false;

  progressEl.textContent = 'Completed';
  progressFillEl.style.width = '100%';

  scoreEl.textContent = `${score}/${totalQuestions}`;
  correctCountEl.textContent = String(score);
  incorrectCountEl.textContent = String(incorrect);
  resultMessageEl.textContent = getCompletionMessage(score);

  restartBtn.focus();
}

function selectAnswer(choiceIndex) {
  if (answered) {
    return;
  }

  answered = true;
  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  const buttons = answersEl.querySelectorAll('button');

  if (isCorrect) {
    score += 1;
    setFeedback('Correct!', 'correct');
  } else {
    const rightText = current.choices[current.answer];
    setFeedback(`Incorrect! The correct answer is ${rightText}.`, 'incorrect');
  }

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) {
      button.classList.add('answer-btn--correct');
    } else if (buttonIndex === choiceIndex) {
      button.classList.add('answer-btn--incorrect');
    } else {
      button.classList.add('answer-btn--muted');
    }
  });

  nextBtn.classList.remove('btn-primary--waiting');
  nextBtn.focus();
}

function render() {
  const current = questions[index];
  answered = false;

  quizPanelEl.hidden = false;
  resultsPanelEl.hidden = true;

  progressEl.textContent = `Question ${index + 1} of ${totalQuestions}`;
  progressFillEl.style.width = `${((index + 1) / totalQuestions) * 100}%`;

  questionEl.textContent = current.text;
  setFeedback('');
  answersEl.replaceChildren();

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';

    const letter = document.createElement('span');
    letter.className = 'choice-letter';
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = String.fromCharCode(65 + choiceIndex);

    const label = document.createElement('span');
    label.className = 'choice-label';
    label.textContent = choice;

    button.append(letter, label);
    button.onclick = () => selectAnswer(choiceIndex);
    answersEl.append(button);
  });

  nextBtn.textContent = index === totalQuestions - 1 ? 'See results' : 'Next question';
  nextBtn.classList.add('btn-primary--waiting');
}

nextBtn.onclick = () => {
  if (!answered) {
    setFeedback('Please select an answer before continuing.', 'warning');
    return;
  }

  if (index < totalQuestions - 1) {
    index += 1;
    render();
    const firstChoice = answersEl.querySelector('button');
    if (firstChoice) {
      firstChoice.focus();
    }
  } else {
    showResults();
  }
};

restartBtn.onclick = () => {
  index = 0;
  score = 0;
  answered = false;
  render();
  const firstChoice = answersEl.querySelector('button');
  if (firstChoice) {
    firstChoice.focus();
  }
};

render();
