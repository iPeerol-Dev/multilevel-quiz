const questionsByLevel = {
  easy: [
  { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], answer: "Blue" },
  { question: "How many legs does a cat have?", options: ["2", "6", "4", "8"], answer: "4" },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Pacific", "Indian", "Arctic"], answer: "Pacific" },
  { question: "What is the capital of Japan?", options: ["Bangkok", "Seoul", "Tokyo", "Beijing"], answer: "Tokyo" },
  { question: "How many continents are there?", options: ["8", "7", "5", "6"], answer: "7" },
  { question: "What is the boiling point of water?", options: ["90°C", "105°C", "100°C", "95°C"], answer: "100°C" },
  { question: "How many sides does a triangle have?", options: ["2", "3", "5", "4"], answer: "3" },
  { question: "What is the largest planet in our solar system?", options: ["Earth", "Saturn", "Jupiter", "Mars"], answer: "Jupiter" },
  { question: "How many hours are in a day?", options: ["20", "24", "12", "30"], answer: "24" },
  { question: "What is the freezing point of water?", options: ["-5°C", "10°C", "0°C", "5°C"], answer: "0°C" },
  { question: "How many months are in a year?", options: ["11", "12", "10", "13"], answer: "12" },
  { question: "What is the capital of Italy?", options: ["Milan", "Rome", "Florence", "Venice"], answer: "Rome" },
  { question: "How many colors are in a rainbow?", options: ["6", "5", "7", "8"], answer: "7" },
  { question: "What is the capital of Spain?", options: ["Seville", "Madrid", "Valencia", "Barcelona"], answer: "Madrid" },
  { question: "How many legs does a spider have?", options: ["12", "8", "10", "6"], answer: "8" },
  { question: "What animal says 'meow'?", options: ["Dog", "Cat", "Cow", "Bird"], answer: "Cat" },
  { question: "What shape is a stop sign?", options: ["Octagon", "Triangle", "Square", "Circle"], answer: "Octagon" },
  { question: "How many wheels does a bicycle have?", options: ["3", "2", "1", "4"], answer: "2" },
  { question: "What season comes after summer?", options: ["Winter", "Fall", "Spring", "Summer"], answer: "Fall" },
  { question: "What is the opposite of hot?", options: ["Freezing", "Warm", "Cold", "Cool"], answer: "Cold" },
  { question: "Which animal is known as the king of the jungle?", options: ["Elephant", "Giraffe", "Lion", "Tiger"], answer: "Lion" },
  { question: "Which shape has four equal sides?", options: ["Circle", "Square", "Rectangle", "Triangle"], answer: "Square" },
  { question: "How many eyes does a human have?", options: ["3", "4", "2", "1"], answer: "2" },
  { question: "Which fruit is yellow and curved?", options: ["Grapes", "Apple", "Banana", "Orange"], answer: "Banana" },
  { question: "What do bees produce?", options: ["Wax", "Milk", "Water", "Honey"], answer: "Honey" },
  { question: "What is the color of an apple?", options: ["Red", "Purple", "Blue", "Black"], answer: "Red" },
  { question: "Which animal barks?", options: ["Sheep", "Cat", "Dog", "Cow"], answer: "Dog" },
  { question: "Which is the tallest animal?", options: ["Giraffe", "Elephant", "Horse", "Lion"], answer: "Giraffe" },
  { question: "What is 5 + 3?", options: ["8", "7", "9", "6"], answer: "8" },
  { question: "Which day comes after Monday?", options: ["Wednesday", "Tuesday", "Sunday", "Friday"], answer: "Tuesday" },
  { question: "What do cows drink?", options: ["Juice", "Milk", "Water", "Tea"], answer: "Water" },
  { question: "Which is a primary color?", options: ["Red", "Green", "Black", "White"], answer: "Red" },
  { question: "What is the first month of the year?", options: ["December", "January", "June", "March"], answer: "January" },
  { question: "Which animal has a trunk?", options: ["Tiger", "Giraffe", "Elephant", "Lion"], answer: "Elephant" },
  { question: "What is 9 – 4?", options: ["3", "4", "5", "6"], answer: "5" },
  { question: "Which planet is closest to the sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: "Mercury" },
  { question: "How many legs does a dog have?", options: ["6", "4", "2", "8"], answer: "4" },
  { question: "Which instrument has six strings?", options: ["Guitar", "Piano", "Flute", "Drums"], answer: "Guitar" },
  { question: "Which is a farm animal?", options: ["Cow", "Lion", "Tiger", "Elephant"], answer: "Cow" },
  { question: "What is 6 × 6?", options: ["30", "36", "42", "32"], answer: "36" },
  { question: "Which is the largest mammal?", options: ["Elephant", "Giraffe", "Blue Whale", "Hippo"], answer: "Blue Whale" },
  { question: "Which fruit is orange in color?", options: ["Apple", "Grapes", "Orange", "Banana"], answer: "Orange" },
  { question: "Which animal lives in water?", options: ["Dog", "Cow", "Fish", "Lion"], answer: "Fish" },
  { question: "Which day comes before Sunday?", options: ["Friday", "Monday", "Saturday", "Wednesday"], answer: "Saturday" },
  { question: "Which season is the coldest?", options: ["Spring", "Autumn", "Winter", "Summer"], answer: "Winter" },
  { question: "What do you use to write?", options: ["Knife", "Pen", "Fork", "Ruler"], answer: "Pen" },
  { question: "Which is a flying animal?", options: ["Dog", "Bird", "Cat", "Elephant"], answer: "Bird" },
  { question: "How many fingers do humans have?", options: ["12", "6", "10", "8"], answer: "10" },
  { question: "Which is used to cook food?", options: ["Chair", "Stove", "Table", "Spoon"], answer: "Stove" },
  { question: "What do you drink?", options: ["Paper", "Stone", "Water", "Sand"], answer: "Water" },
],
 medium: [
  { question: "What is the smallest country?", options: ["Monaco", "San Marino", "Liechtenstein", "Vatican City"], answer: "Vatican City" },
  { question: "What is the hardest natural substance?", options: ["Gold", "Diamond", "Iron", "Platinum"], answer: "Diamond" },
  { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], answer: "Da Vinci" },
  { question: "How many bones are in the human body?", options: ["210", "208", "206", "212"], answer: "206" },
  { question: "What is the largest mammal?", options: ["Elephant", "Polar Bear", "Blue Whale", "Giraffe"], answer: "Blue Whale" },
  { question: "What year did WWII end?", options: ["1943", "1945", "1946", "1944"], answer: "1945" },
  { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"], answer: "300,000 km/s" },
  { question: "Who invented the telephone?", options: ["Tesla", "Edison", "Bell", "Franklin"], answer: "Bell" },
  { question: "What is the currency of the UK?", options: ["Dollar", "Pound Sterling", "Euro", "Franc"], answer: "Pound Sterling" },
  { question: "How many players on a soccer team?", options: ["12", "11", "10", "9"], answer: "11" },
  { question: "Who wrote Harry Potter?", options: ["Tolkien", "Dahl", "Rowling", "Lewis"], answer: "Rowling" },
  { question: "What is the capital of Australia?", options: ["Melbourne", "Canberra", "Sydney", "Brisbane"], answer: "Canberra" },
  { question: "How many sides does a hexagon have?", options: ["7", "5", "6", "8"], answer: "6" },
  { question: "What is the chemical formula for water?", options: ["H2O2", "CO2", "O2", "H2O"], answer: "H2O" },
  { question: "Who first walked on the moon?", options: ["Glenn", "Aldrin", "Armstrong", "Gagarin"], answer: "Armstrong" },
  { question: "What is the tallest mountain?", options: ["K2", "Lhotse", "Everest", "Kangchenjunga"], answer: "Everest" },
  { question: "How many teeth does an adult have?", options: ["28", "34", "32", "30"], answer: "32" },
  { question: "What is the largest continent?", options: ["Europe", "Asia", "Africa", "America"], answer: "Asia" },
  { question: "What gas do plants absorb?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon Dioxide"], answer: "Carbon Dioxide" },
  { question: "Who discovered gravity?", options: ["Newton", "Galileo", "Einstein", "Hawking"], answer: "Newton" },
  { question: "What is the smallest planet?", options: ["Pluto", "Mars", "Venus", "Mercury"], answer: "Mercury" },
  { question: "How many strings on a violin?", options: ["5", "6", "3", "4"], answer: "4" },
  { question: "Which organ pumps blood?", options: ["Brain", "Lungs", "Kidney", "Heart"], answer: "Heart" },
  { question: "Who was the first US president?", options: ["Lincoln", "Adams", "George Washington", "Jefferson"], answer: "George Washington" },
  { question: "What is H2SO4?", options: ["Acetic Acid", "Sulfuric Acid", "Hydrochloric Acid", "Nitric Acid"], answer: "Sulfuric Acid" },
  { question: "What is the main gas in air?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
  { question: "Which planet is largest?", options: ["Earth", "Saturn", "Neptune", "Jupiter"], answer: "Jupiter" },
  { question: "Who painted Starry Night?", options: ["Michelangelo", "Van Gogh", "Picasso", "Da Vinci"], answer: "Van Gogh" },
  { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: "Ottawa" },
  { question: "Which element has atomic number 1?", options: ["Helium", "Hydrogen", "Oxygen", "Carbon"], answer: "Hydrogen" },
  { question: "Who wrote 'The Odyssey'?", options: ["Dante", "Virgil", "Homer", "Shakespeare"], answer: "Homer" },
  { question: "What is the formula for speed?", options: ["Mass / Volume", "Distance / Time", "Time / Distance", "Force / Area"], answer: "Distance / Time" },
  { question: "Which planet is known for rings?", options: ["Jupiter", "Mars", "Saturn", "Venus"], answer: "Saturn" },
  { question: "Which scientist developed relativity?", options: ["Bohr", "Galileo", "Einstein", "Newton"], answer: "Einstein" },
  { question: "What is the smallest bone in humans?", options: ["Stapes", "Radius", "Tibia", "Femur"], answer: "Stapes" },
  { question: "What is the largest desert?", options: ["Sahara", "Arabian", "Gobi", "Antarctic"], answer: "Antarctic" },
  { question: "How many chambers in the human heart?", options: ["2", "5", "4", "3"], answer: "4" },
  { question: "Which vitamin is from the sun?", options: ["Vitamin B12", "Vitamin D", "Vitamin C", "Vitamin A"], answer: "Vitamin D" },
  { question: "Which gas do humans breathe out?", options: ["Oxygen", "Hydrogen", "Carbon Dioxide", "Nitrogen"], answer: "Carbon Dioxide" },
  { question: "Which country has the Great Wall?", options: ["Korea", "Japan", "India", "China"], answer: "China" },
  { question: "Which organ helps you breathe?", options: ["Heart", "Liver", "Kidney", "Lungs"], answer: "Lungs" },
  { question: "What is the largest planet in the solar system?", options: ["Mars", "Earth", "Saturn", "Jupiter"], answer: "Jupiter" },
  { question: "What is the chemical symbol for water?", options: ["O2", "CO2", "H2O2", "H2O"], answer: "H2O" },
  { question: "Who invented the light bulb?", options: ["Newton", "Bell", "Tesla", "Edison"], answer: "Edison" },
  { question: "What is the capital of Germany?", options: ["Berlin", "Frankfurt", "Munich", "Hamburg"], answer: "Berlin" },
  { question: "How many states are in the USA?", options: ["48", "52", "49", "50"], answer: "50" },
  { question: "Which planet is red?", options: ["Mercury", "Mars", "Venus", "Jupiter"], answer: "Mars" },
  { question: "Who wrote '1984'?", options: ["George Orwell", "Shakespeare", "Huxley", "Tolstoy"], answer: "George Orwell" },
  { question: "Which blood cells fight infection?", options: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"], answer: "White Blood Cells" },
  { question: "Which metal is liquid at room temperature?", options: ["Gold", "Silver", "Copper", "Mercury"], answer: "Mercury" },
 ],
 hard: [
  { question: "What is the capital of Canada?", options: ["Vancouver", "Montreal", "Ottawa", "Toronto"], answer: "Ottawa" },
  { question: "How many hearts does an octopus have?", options: ["1", "3", "4", "2"], answer: "3" },
  { question: "What is the largest organ in humans?", options: ["Heart", "Skin", "Liver", "Brain"], answer: "Skin" },
  { question: "What year did the Titanic sink?", options: ["1910", "1913", "1912", "1911"], answer: "1912" },
  { question: "What language is spoken in Brazil?", options: ["Portuguese", "French", "English", "Spanish"], answer: "Portuguese" },
  { question: "How many strings on a guitar?", options: ["5", "7", "6", "4"], answer: "6" },
  { question: "Who discovered penicillin?", options: ["Fleming", "Curie", "Newton", "Pasteur"], answer: "Fleming" },
  { question: "What is the smallest ocean?", options: ["Indian", "Atlantic", "Arctic", "Southern"], answer: "Arctic" },
  { question: "Who painted The Starry Night?", options: ["Dali", "Picasso", "Monet", "Van Gogh"], answer: "Van Gogh" },
  { question: "What is the square root of 144?", options: ["11", "12", "13", "10"], answer: "12" },
  { question: "What is the largest island?", options: ["Greenland", "Borneo", "Madagascar", "New Guinea"], answer: "Greenland" },
  { question: "How many minutes in a day?", options: ["1240", "1340", "1440", "1540"], answer: "1440" },
  { question: "What is China's national animal?", options: ["Dragon", "Red Panda", "Giant Panda", "Tiger"], answer: "Giant Panda" },
  { question: "What is the largest bird?", options: ["Albatross", "Ostrich", "Emu", "Eagle"], answer: "Ostrich" },
  { question: "How many Olympic rings?", options: ["6", "3", "5", "4"], answer: "5" },
  { question: "What is the largest desert?", options: ["Gobi", "Sahara", "Antarctic", "Arabian"], answer: "Antarctic" },
  { question: "When did Columbus reach Americas?", options: ["1492", "1500", "1482", "1510"], answer: "1492" },
  { question: "What element has atomic number 1?", options: ["Oxygen", "Hydrogen", "Helium", "Carbon"], answer: "Hydrogen" },
  { question: "How many Beethoven symphonies?", options: ["10", "8", "9", "7"], answer: "9" },
  { question: "What is the smallest bone in humans?", options: ["Femur", "Tibia", "Stapes", "Radius"], answer: "Stapes" },
  { question: "What is the largest lake in Africa?", options: ["Malawi", "Tanganyika", "Victoria", "Chad"], answer: "Victoria" },
  { question: "Who developed relativity theory?", options: ["Einstein", "Hawking", "Bohr", "Newton"], answer: "Einstein" },
  { question: "What is the pH of pure water?", options: ["5", "6", "7", "8"], answer: "7" },
  { question: "How many chambers in a human heart?", options: ["5", "2", "3", "4"], answer: "4" },
  { question: "Which planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], answer: "Saturn" },
  { question: "Who wrote 'War and Peace'?", options: ["Dostoevsky", "Pushkin", "Tolstoy", "Chekhov"], answer: "Tolstoy" },
  { question: "What is the largest volcano?", options: ["Etna", "Mauna Loa", "Kilimanjaro", "Vesuvius"], answer: "Mauna Loa" },
  { question: "Which is the hottest planet?", options: ["Mercury", "Venus", "Mars", "Jupiter"], answer: "Venus" },
  { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "CO2", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
  { question: "Which element has symbol 'Fe'?", options: ["Francium", "Fermium", "Fluorine", "Iron"], answer: "Iron" },
  { question: "What is the largest mammal on land?", options: ["Elephant", "Hippo", "Giraffe", "Rhino"], answer: "Elephant" },
  { question: "Which is the deepest ocean?", options: ["Indian", "Pacific", "Arctic", "Atlantic"], answer: "Pacific" },
  { question: "Who was the first man in space?", options: ["Armstrong", "Gagarin", "Glenn", "Aldrin"], answer: "Gagarin" },
  { question: "Which country is known as the Land of the Rising Sun?", options: ["Korea", "China", "Japan", "Thailand"], answer: "Japan" },
  { question: "What is the chemical formula for salt?", options: ["KCl", "CaCO3", "NaCl", "Na2SO4"], answer: "NaCl" },
  { question: "Which planet is known as the Morning Star?", options: ["Mars", "Venus", "Jupiter", "Mercury"], answer: "Venus" },
  { question: "Which element is a noble gas?", options: ["Neon", "Hydrogen", "Nitrogen", "Oxygen"], answer: "Neon" },
  { question: "Who painted The Last Supper?", options: ["Raphael", "Da Vinci", "Rembrandt", "Michelangelo"], answer: "Da Vinci" },
  { question: "What is the SI unit of force?", options: ["Pascal", "Newton", "Joule", "Watt"], answer: "Newton" },
  { question: "Which is the fastest land animal?", options: ["Horse", "Cheetah", "Lion", "Tiger"], answer: "Cheetah" },
  { question: "Which organ produces insulin?", options: ["Heart", "Pancreas", "Kidney", "Liver"], answer: "Pancreas" },
  { question: "Which metal is the best conductor?", options: ["Aluminium", "Gold", "Copper", "Silver"], answer: "Silver" },
  { question: "Which is the second largest planet?", options: ["Saturn", "Neptune", "Jupiter", "Uranus"], answer: "Saturn" },
  { question: "Who wrote 'The Divine Comedy'?", options: ["Virgil", "Dante", "Shakespeare", "Homer"], answer: "Dante" },
  { question: "Which planet rotates on its side?", options: ["Venus", "Uranus", "Earth", "Mars"], answer: "Uranus" },
  { question: "Which blood type is universal donor?", options: ["B+", "O-", "A+", "AB+"], answer: "O-" },
  { question: "Which country invented paper?", options: ["Egypt", "China", "Greece", "India"], answer: "China" },
  { question: "What is the densest naturally occurring element?", options: ["Lead", "Osmium", "Gold", "Uranium"], answer: "Osmium" },
  { question: "Which is the largest coral reef?", options: ["Belize Barrier Reef", "Red Sea Reef", "New Caledonia Reef", "Great Barrier Reef"], answer: "Great Barrier Reef" },
  { question: "What is the chemical symbol for potassium?", options: ["P", "K", "Po", "Pt"], answer: "K" },
],
};

 const levelConfig = {
  easy: { name: "Easy", icon: "🌱", time: 600, passScore: 70 },
  medium: { name: "Medium", icon: "⚡", time: 720, passScore: 70 },
  hard: { name: "Hard", icon: "🔥", time: 900, passScore: 70 },
};

let currentLevel = null;
let questions = [];
let questionNumber = 0;
let userAnswers = [];
let submitted = false;
let timeRemaining = 0;
let timerInterval;
let unlockedLevels = { easy: true, medium: false, hard: false };
let levelScores = { easy: null, medium: null, hard: null };

// Utility function to shuffle an array
function shuffleArray(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

function renderLevelCards() {
  const container = document.getElementById("level-cards");
  container.innerHTML = "";

  Object.keys(levelConfig).forEach((levelKey) => {
    const config = levelConfig[levelKey];
    const isUnlocked = unlockedLevels[levelKey];
    const score = levelScores[levelKey];
    const isPassed = score !== null && score >= config.passScore;

    const card = document.createElement("div");
    card.className = `level-card ${levelKey} ${isUnlocked ? "" : "locked"} ${
      isPassed ? "completed" : ""
    }`;

    let statusText = "";
    if (!isUnlocked) {
      statusText = "🔒 Locked";
    } else if (isPassed) {
      statusText = `✅ Passed (${score}%)`;
    } else if (score !== null) {
      statusText = `Try Again (${score}%)`;
    } else {
      statusText = "Not Started";
    }

    card.innerHTML = `
      <div class="level-icon">${config.icon}</div>
      <div class="level-title">${config.name}</div>
      <div class="level-info">${questionsByLevel[levelKey].length} Questions</div>
      <div class="level-info">${Math.floor(config.time / 60)} Minutes</div>
      <div class="level-info">Pass Mark: ${config.passScore}%</div>
      <div class="level-status">${statusText}</div>
    `;

    if (isUnlocked) {
      const startBtn = document.createElement("div");
      startBtn.className = "start-btn";
      startBtn.textContent = "Start Quiz";
      startBtn.onclick = (e) => {
        e.stopPropagation();
        startLevel(levelKey);
      };
      card.appendChild(startBtn);
      card.onclick = () => startLevel(levelKey);
    }

    container.appendChild(card);
  });
}

// ---- MODIFIED startLevel FUNCTION ----
function startLevel(levelKey) {
  currentLevel = levelKey;

  // Shuffle questions and options
  questions = shuffleArray([...questionsByLevel[levelKey]]).map((q) => {
    return { ...q, options: shuffleArray([...q.options]) };
  });

  userAnswers = Array(questions.length).fill("");
  questionNumber = 0;
  submitted = false;
  timeRemaining = levelConfig[levelKey].time;

  document.getElementById("level-select-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";

  const badge = document.getElementById("current-difficulty-badge");
  badge.className = `difficulty-badge ${levelKey}`;
  badge.textContent = `${levelConfig[levelKey].icon} ${levelConfig[levelKey].name} Level`;

  updateTimerDisplay();
  showQuestion();
  startTimer();
}

function backToLevels() {
  stopTimer();
  document.getElementById("level-select-screen").style.display = "block";
  document.getElementById("quiz-screen").style.display = "none";

  document.getElementById("navigation").style.display = "flex";
  document.getElementById("submitBtn").style.display = "block";
  document.getElementById("backBtn").style.display = "block";
  document.getElementById("question-info").style.display = "block";
  document.getElementById("timer").style.display = "block";
  document.getElementById("timer").style.color = "#667eea";

  renderLevelCards();
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      showMessage("Time's up! Auto-submitting...", "error");
      setTimeout(() => submitQuiz(), 2000);
    } else if (timeRemaining <= 60) {
      document.getElementById("timer").style.color = "#f44336";
    } else if (timeRemaining <= 180) {
      document.getElementById("timer").style.color = "#ff9800";
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

function updateTimerDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  document.getElementById("time-display").textContent = `${minutes}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

// ---- PROGRESS, NAVIGATION, MESSAGE, QUESTION FUNCTIONS ----
function updateProgress() {
  const progress = ((questionNumber + 1) / questions.length) * 100;
  document.getElementById("progress").style.width = progress + "%";
}

function updateQuestionInfo() {
  const answered = userAnswers.filter((a) => a !== "").length;
  document.getElementById(
    "question-info"
  ).textContent = `Question ${questionNumber + 1} of ${questions.length} • ${answered} Answered`;
}

function updateNavigationButtons() {
  document.getElementById("prevBtn").disabled = questionNumber === 0;
  document.getElementById("nextBtn").disabled =
    questionNumber === questions.length - 1;
}

function showMessage(text, type) {
  const msg = document.getElementById("message");
  msg.textContent = text;
  msg.className = `show ${type}`;
  setTimeout(() => msg.classList.remove("show"), 3000);
}

function showQuestion() {
  if (submitted) return;

  const container = document.getElementById("quiz-container");
  const q = questions[questionNumber];

  let html = `<div class="question-container"><p><strong>${
    questionNumber + 1
  }. ${q.question}</strong></p>`;

  q.options.forEach((option) => {
    const checked = userAnswers[questionNumber] === option ? "checked" : "";
    html += `
      <label>
        <input type="radio" name="q${questionNumber}" value="${option}" ${checked} onchange="selectAnswer('${option}')">
        ${option}
      </label>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;

  updateProgress();
  updateQuestionInfo();
  updateNavigationButtons();
}

function selectAnswer(option) {
  userAnswers[questionNumber] = option;
  updateQuestionInfo();
}

function nextButton() {
  if (questionNumber < questions.length - 1) {
    questionNumber++;
    showQuestion();
  }
}

function prevButton() {
  if (questionNumber > 0) {
    questionNumber--;
    showQuestion();
  }
}

// ---- MODIFIED showResults FUNCTION ----
function submitQuiz() {
  if (submitted) return;
  submitted = true;
  stopTimer();

  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (userAnswers[idx] === q.answer) correctCount++;
  });

  const score = Math.round((correctCount / questions.length) * 100);
  levelScores[currentLevel] = score;

  if (score >= levelConfig[currentLevel].passScore) {
    if (currentLevel === "easy") unlockedLevels.medium = true;
    if (currentLevel === "medium") unlockedLevels.hard = true;
  }

  // Show only results
  const container = document.getElementById("quiz-container");
  container.innerHTML = `
    <div class="result-container">
      <h2>${currentLevel.toUpperCase()} LEVEL RESULTS</h2>
      <div class="result-score">${score}%</div>
      <div class="result-message ${
        score >= levelConfig[currentLevel].passScore ? "pass" : "fail"
      }">
        ${
          score >= levelConfig[currentLevel].passScore
            ? "🎉 Congratulations! You passed!"
            : "😔 You did not pass. Try again!"
        }
      </div>
    </div>
  `;

  document.getElementById("navigation").style.display = "none";
  document.getElementById("submitBtn").style.display = "none";

  renderLevelCards();
}

// Initialize the level cards on page load
renderLevelCards();
