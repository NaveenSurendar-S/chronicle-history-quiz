const QUESTIONS = [
  {
    topic: "Ancient Civilizations",
    question: "Which ancient civilization built the city of Petra, famous for its rock-cut architecture?",
    options: ["The Phoenicians", "The Nabataeans", "The Hittites", "The Minoans"],
    answer: 1,
    explanation: "The Nabataeans carved Petra's monumental facades directly into sandstone cliffs. The city became a major trading hub in what is now Jordan."
  },
  {
    topic: "Ancient Civilizations",
    question: "What was the primary writing system used by ancient Egyptians?",
    options: ["Cuneiform", "Linear B", "Hieroglyphics", "The Phoenician alphabet"],
    answer: 2,
    explanation: "Egyptian hieroglyphics combined picture signs and symbols for sounds. They were used on temples and monuments as well as in more cursive forms on papyrus."
  },
  {
    topic: "Ancient Civilizations",
    question: "The ancient city of Carthage was located in what is now which country?",
    options: ["Greece", "Tunisia", "Egypt", "Turkey"],
    answer: 1,
    explanation: "Carthage stood near modern Tunis in Tunisia. Founded by Phoenician settlers, it became a powerful Mediterranean city and Rome's rival."
  },
  {
    topic: "Ancient Civilizations",
    question: "Who is traditionally credited with unifying China and becoming its first emperor in 221 BCE?",
    options: ["Liu Bang", "Qin Shi Huang", "Sun Tzu", "Confucius"],
    answer: 1,
    explanation: "Qin Shi Huang unified the warring states in 221 BCE and established the Qin dynasty. His reign also began construction of a connected frontier wall."
  },
  {
    topic: "Ancient Civilizations",
    question: "Which Greek city-state is most associated with the birth of direct democracy?",
    options: ["Sparta", "Corinth", "Athens", "Thebes"],
    answer: 2,
    explanation: "Athens developed a form of direct democracy in the 5th century BCE. Participation was limited to male citizens, not all residents."
  },
  {
    topic: "Ancient Civilizations",
    question: "The Code of Hammurabi originated in which ancient civilization?",
    options: ["Babylonian", "Roman", "Persian", "Indus Valley"],
    answer: 0,
    explanation: "Hammurabi ruled the Babylonian Empire in the 18th century BCE. His famous stele recorded laws and punishments across the kingdom."
  },
  {
    topic: "Medieval World",
    question: "In which year did the Battle of Hastings take place?",
    options: ["1016", "1066", "1099", "1215"],
    answer: 1,
    explanation: "William, Duke of Normandy, defeated King Harold II at Hastings in 1066. The Norman conquest transformed England's ruling class and language."
  },
  {
    topic: "Medieval World",
    question: "Which document, sealed by King John in 1215, limited the English monarch's power?",
    options: ["The Domesday Book", "The Magna Carta", "The Bill of Rights", "The Treaty of Paris"],
    answer: 1,
    explanation: "The Magna Carta was sealed in 1215 after a revolt by English barons. It established that the king was subject to the law."
  },
  {
    topic: "Medieval World",
    question: "Mansa Musa ruled which West African empire during the 14th century?",
    options: ["Songhai", "Ghana", "Mali", "Aksum"],
    answer: 2,
    explanation: "Mansa Musa ruled the Mali Empire. His pilgrimage to Mecca in 1324 demonstrated Mali's wealth and connected it to the wider Islamic world."
  },
  {
    topic: "Medieval World",
    question: "What was the capital of the Byzantine Empire?",
    options: ["Alexandria", "Constantinople", "Antioch", "Jerusalem"],
    answer: 1,
    explanation: "Constantinople, founded as the new Roman capital by Constantine, remained the Byzantine Empire's center until its capture in 1453."
  },
  {
    topic: "Medieval World",
    question: "The Black Death devastated Europe most severely during which century?",
    options: ["11th century", "13th century", "14th century", "16th century"],
    answer: 2,
    explanation: "The plague reached Europe in 1347 and killed a large share of its population over the following years, reshaping society and the economy."
  },
  {
    topic: "Medieval World",
    question: "The Silk Road was best described as what?",
    options: ["A single paved highway", "A network of trade routes", "A medieval European sea route", "A Roman military road"],
    answer: 1,
    explanation: "The Silk Road was a network of land and sea routes linking East Asia, Central Asia, the Middle East, and Europe, carrying goods and ideas."
  },
  {
    topic: "Early Modern Era",
    question: "Which invention is Johannes Gutenberg best known for introducing to Europe around 1450?",
    options: ["The telescope", "The movable-type printing press", "The mechanical clock", "The steam engine"],
    answer: 1,
    explanation: "Gutenberg's movable-type printing press made copying books much faster and cheaper, helping ideas spread widely across Europe."
  },
  {
    topic: "Early Modern Era",
    question: "Which explorer's 1492 voyage across the Atlantic was sponsored by Spain?",
    options: ["Vasco da Gama", "Ferdinand Magellan", "Christopher Columbus", "James Cook"],
    answer: 2,
    explanation: "Christopher Columbus sailed west under the Spanish crown in 1492 and reached the Caribbean. Indigenous peoples already inhabited the lands he encountered."
  },
  {
    topic: "Early Modern Era",
    question: "The Protestant Reformation is commonly dated from which event in 1517?",
    options: ["The Council of Trent", "Martin Luther's Ninety-five Theses", "The Peace of Westphalia", "The English Civil War"],
    answer: 1,
    explanation: "In 1517, Martin Luther circulated his Ninety-five Theses criticizing church practices. This helped spark the Protestant Reformation."
  },
  {
    topic: "Early Modern Era",
    question: "Which empire was ruled by Suleiman the Magnificent?",
    options: ["Mughal Empire", "Ottoman Empire", "Mongol Empire", "Safavid Empire"],
    answer: 1,
    explanation: "Suleiman ruled the Ottoman Empire from 1520 to 1566, overseeing major territorial expansion and legal and cultural achievements."
  },
  {
    topic: "Early Modern Era",
    question: "The Taj Mahal was commissioned by which Mughal emperor?",
    options: ["Akbar", "Babur", "Shah Jahan", "Aurangzeb"],
    answer: 2,
    explanation: "Shah Jahan commissioned the Taj Mahal in memory of his wife Mumtaz Mahal. Construction began in 1632 in Agra, India."
  },
  {
    topic: "Early Modern Era",
    question: "Which 1648 settlement helped end the Thirty Years' War in Europe?",
    options: ["Treaty of Versailles", "Peace of Westphalia", "Treaty of Utrecht", "Congress of Vienna"],
    answer: 1,
    explanation: "The Peace of Westphalia comprised treaties signed in 1648. It ended the Thirty Years' War and reshaped political arrangements in central Europe."
  },
  {
    topic: "Revolutions & Modern History",
    question: "In which year did the French Revolution begin?",
    options: ["1688", "1776", "1789", "1815"],
    answer: 2,
    explanation: "The French Revolution began in 1789, amid financial crisis and demands for political change. The storming of the Bastille became its iconic early event."
  },
  {
    topic: "Revolutions & Modern History",
    question: "The Meiji Restoration of 1868 took place in which country?",
    options: ["China", "Japan", "Korea", "Thailand"],
    answer: 1,
    explanation: "The Meiji Restoration returned political authority to the emperor in Japan and launched rapid modernization and industrialization."
  },
  {
    topic: "Revolutions & Modern History",
    question: "Which event is generally considered the immediate trigger of World War I?",
    options: ["The invasion of Poland", "The assassination of Archduke Franz Ferdinand", "The sinking of the Lusitania", "The Russian Revolution"],
    answer: 1,
    explanation: "The assassination of Archduke Franz Ferdinand in Sarajevo on June 28, 1914, set off a diplomatic crisis that escalated into world war."
  },
  {
    topic: "Revolutions & Modern History",
    question: "In what year did the Berlin Wall fall?",
    options: ["1961", "1975", "1989", "1991"],
    answer: 2,
    explanation: "The Berlin Wall opened on November 9, 1989, amid peaceful protests and political change in East Germany. German reunification followed in 1990."
  },
  {
    topic: "Revolutions & Modern History",
    question: "Who became South Africa's first democratically elected president in 1994?",
    options: ["Desmond Tutu", "F. W. de Klerk", "Nelson Mandela", "Thabo Mbeki"],
    answer: 2,
    explanation: "Nelson Mandela became president after South Africa's first fully inclusive democratic election in 1994, which ended apartheid rule."
  },
  {
    topic: "Revolutions & Modern History",
    question: "Which document declared the American colonies' independence from Britain in 1776?",
    options: ["The Constitution", "The Bill of Rights", "The Declaration of Independence", "The Articles of Confederation"],
    answer: 2,
    explanation: "The Continental Congress adopted the Declaration of Independence on July 4, 1776, formally announcing the colonies' separation from Britain."
  }
];

const TOPICS = ["All history", ...new Set(QUESTIONS.map((item) => item.topic))];
const STORAGE_KEY = "chronicle-history-quiz-results-v1";
const app = document.querySelector("#app");

let selectedTopic = TOPICS[0];
let quizQuestions = [];
let currentIndex = 0;
let answers = [];
let locked = false;

function readHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((result) =>
      result &&
      Number.isFinite(result.score) &&
      Number.isFinite(result.total) &&
      result.topics &&
      typeof result.topics === "object"
    );
  } catch (error) {
    console.error("Could not read saved quiz history.", error);
    return [];
  }
}

function saveResult(result) {
  const history = readHistory();
  history.push(result);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-50)));
  } catch (error) {
    console.error("Could not save quiz result.", error);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function buildQuiz() {
  if (selectedTopic !== TOPICS[0]) {
    return shuffle(QUESTIONS.filter((item) => item.topic === selectedTopic));
  }

  const topicGroups = [...new Set(QUESTIONS.map((item) => item.topic))]
    .map((topic) => shuffle(QUESTIONS.filter((item) => item.topic === topic)));
  const balanced = [];
  for (let round = 0; round < 3; round += 1) {
    topicGroups.forEach((group) => balanced.push(group[round]));
  }
  return shuffle(balanced);
}

function renderHome() {
  const history = readHistory();
  const totalAnswered = history.reduce((sum, result) => sum + result.total, 0);
  const overallRate = totalAnswered
    ? Math.round((history.reduce((sum, result) => sum + result.score, 0) / totalAnswered) * 100)
    : null;
  const lastResult = history.at(-1);

  app.innerHTML = `
    <section class="home-layout">
      <div class="hero">
        <p class="eyebrow">A history quiz for the curious</p>
        <h1 class="hero-title">The past is full of <em>surprises.</em></h1>
        <p class="hero-copy">Travel through ancient empires, medieval worlds, and modern turning points. Choose a chapter, test what you know, and leave each round with something new.</p>
        <p class="topic-label">Choose your chapter</p>
        <div class="topic-options" role="group" aria-label="Choose a history topic">
          ${TOPICS.map((topic) => `
            <button class="topic-chip" type="button" data-topic="${escapeHtml(topic)}" aria-pressed="${topic === selectedTopic}">
              ${escapeHtml(topic)}
            </button>
          `).join("")}
        </div>
        <button class="primary-button" id="start-quiz" type="button">
          Begin your journey <span class="button-arrow" aria-hidden="true">→</span>
        </button>
      </div>
      <aside class="side-card" aria-label="Your learning record">
        <h2>Your learning record</h2>
        <p class="card-subtitle">${history.length ? "Every round adds to your story." : "Your first chapter starts here."}</p>
        <div class="stat-grid">
          <div class="stat-box"><span class="stat-value">${history.length}</span><span class="stat-label">Rounds played</span></div>
          <div class="stat-box"><span class="stat-value">${overallRate === null ? "—" : `${overallRate}%`}</span><span class="stat-label">Overall accuracy</span></div>
        </div>
        <p class="history-note">${lastResult
          ? `Last round: ${lastResult.score} of ${lastResult.total} correct. Your next summary will show how you are progressing.`
          : "After each round, see which eras feel familiar and which are worth exploring again."}</p>
      </aside>
    </section>
  `;

  app.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTopic = button.dataset.topic;
      renderHome();
      app.querySelector(`[data-topic="${CSS.escape(selectedTopic)}"]`)?.focus();
    });
  });
  app.querySelector("#start-quiz").addEventListener("click", startQuiz);
}

function startQuiz() {
  quizQuestions = buildQuiz();
  currentIndex = 0;
  answers = [];
  locked = false;
  renderQuestion();
}

function renderQuestion() {
  const item = quizQuestions[currentIndex];
  const answeredCount = currentIndex;
  app.innerHTML = `
    <section class="quiz-layout" aria-label="History quiz">
      <div class="quiz-top">
        <span class="quiz-topic">${escapeHtml(selectedTopic)}</span>
        <span>Question ${currentIndex + 1} <span aria-hidden="true">/</span> ${quizQuestions.length}</span>
      </div>
      <div class="progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="${quizQuestions.length}" aria-valuenow="${answeredCount}">
        <div class="progress-fill" style="width:${(answeredCount / quizQuestions.length) * 100}%"></div>
      </div>
      <div class="question-card">
        <p class="question-kicker">${escapeHtml(item.topic)}</p>
        <h1 class="question-title">${escapeHtml(item.question)}</h1>
        <div class="answer-list">
          ${item.options.map((option, index) => `
            <button class="answer-option" type="button" data-answer="${index}">
              <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
              <span>${escapeHtml(option)}</span>
            </button>
          `).join("")}
        </div>
        <div id="answer-feedback"></div>
        <div class="quiz-footer">
          <button class="text-button" id="quit-quiz" type="button">← Exit quiz</button>
          <button class="primary-button" id="next-question" type="button" hidden>
            ${currentIndex === quizQuestions.length - 1 ? "See my results" : "Next question"}
            <span class="button-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  `;

  app.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer)));
  });
  app.querySelector("#quit-quiz").addEventListener("click", renderHome);
  app.querySelector("#next-question").addEventListener("click", advanceQuiz);
}

function chooseAnswer(choice) {
  if (locked) return;
  locked = true;
  const item = quizQuestions[currentIndex];
  const correct = choice === item.answer;
  answers.push({ question: item, choice, correct });

  app.querySelectorAll("[data-answer]").forEach((button) => {
    const index = Number(button.dataset.answer);
    button.disabled = true;
    if (index === item.answer) button.classList.add("is-correct");
    if (index === choice && !correct) button.classList.add("is-wrong");
  });

  const feedback = app.querySelector("#answer-feedback");
  feedback.className = `feedback ${correct ? "is-right" : "is-wrong"}`;
  feedback.innerHTML = `
    <div class="feedback-heading">${correct ? "That's right!" : `Not quite — the answer is ${escapeHtml(item.options[item.answer])}.`}</div>
    <p>${escapeHtml(item.explanation)}</p>
  `;
  const nextButton = app.querySelector("#next-question");
  nextButton.hidden = false;
  nextButton.focus();
}

function advanceQuiz() {
  if (!locked) return;
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex += 1;
    locked = false;
    renderQuestion();
    return;
  }
  finishQuiz();
}

function makeTopicResults() {
  return answers.reduce((results, answer) => {
    const topic = answer.question.topic;
    results[topic] ??= { correct: 0, total: 0 };
    results[topic].total += 1;
    if (answer.correct) results[topic].correct += 1;
    return results;
  }, {});
}

function getImprovementInsight(topicResults, previous) {
  const topics = Object.entries(topicResults);
  const weakest = [...topics].sort((a, b) =>
    (a[1].correct / a[1].total) - (b[1].correct / b[1].total)
  )[0];
  const suggestions = {
    "Ancient Civilizations": "Try revisiting the major ancient cultures and the places, writing systems, and leaders that distinguish them.",
    "Medieval World": "A quick timeline review of medieval empires, trade routes, and landmark events will help connect this era.",
    "Early Modern Era": "Focus on the sequence of early modern turning points and the people and empires behind them.",
    "Revolutions & Modern History": "Review a modern-history timeline, especially the causes and dates that connect each major turning point."
  };
  const recentPrevious = previous.at(-1);

  if (!weakest) {
    return { title: "Keep exploring", text: "Choose another chapter and keep building your history knowledge." };
  }

  const [weakTopic, weakStats] = weakest;
  const weakRate = Math.round((weakStats.correct / weakStats.total) * 100);
  const priorTopicAttempts = previous
    .map((result) => result.topics?.[weakTopic])
    .filter((result) => result && result.total > 0);
  const priorRate = priorTopicAttempts.length
    ? Math.round((priorTopicAttempts.reduce((sum, result) => sum + result.correct, 0) /
      priorTopicAttempts.reduce((sum, result) => sum + result.total, 0)) * 100)
    : null;

  if (priorRate !== null) {
    const difference = weakRate - priorRate;
    const comparison = difference > 0
      ? ` That's ${difference} percentage points better than your earlier ${weakTopic} attempts — keep it up.`
      : difference < 0
        ? ` This is ${Math.abs(difference)} percentage points below your earlier result in this area, so a short review could help.`
        : " You matched your earlier result in this area.";
    return {
      title: `Your next focus: ${weakTopic}`,
      text: `You got ${weakStats.correct} of ${weakStats.total} right in ${weakTopic} (${weakRate}%).${comparison} ${suggestions[weakTopic] || "Revisit this topic before your next round."}`
    };
  }

  const pastNote = recentPrevious
    ? "Compared with your last round, this gives us a baseline for this chapter."
    : "This first round gives us a baseline; play again to see how your knowledge grows.";
  return {
    title: `Your next focus: ${weakTopic}`,
    text: `You got ${weakStats.correct} of ${weakStats.total} right in ${weakTopic} (${weakRate}%). ${suggestions[weakTopic] || "Revisit this topic before your next round."} ${pastNote}`
  };
}

function resultMessage(percent) {
  if (percent >= 90) return ["A remarkable recall", "You brought an impressive range of history knowledge to this round. Keep following the threads that interest you."];
  if (percent >= 70) return ["A strong showing", "You have a solid grasp of these stories. A little targeted review can make your knowledge even sharper."];
  if (percent >= 45) return ["A curious beginning", "You are building your sense of the past. Every answer is a new detail to carry into the next round."];
  return ["Every expert starts somewhere", "History is a big story, and this is just one chapter. Take a look at the explanations, then give it another go."];
}

function finishQuiz() {
  const score = answers.filter((answer) => answer.correct).length;
  const total = answers.length;
  const result = {
    date: new Date().toISOString(),
    score,
    total,
    topic: selectedTopic,
    topics: makeTopicResults()
  };
  const previous = readHistory();
  saveResult(result);
  renderResults(result, previous);
}

function renderResults(result, previous) {
  const percent = Math.round((result.score / result.total) * 100);
  const [headline, summary] = resultMessage(percent);
  const insight = getImprovementInsight(result.topics, previous);
  const topicRows = Object.entries(result.topics)
    .sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))
    .map(([topic, stats]) => {
      const rate = Math.round((stats.correct / stats.total) * 100);
      return `
        <div class="topic-result">
          <span class="topic-result-name">${escapeHtml(topic)}</span>
          <div class="topic-track" role="progressbar" aria-label="${escapeHtml(topic)} accuracy" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rate}">
            <div class="topic-fill ${rate < 60 ? "needs-work" : ""}" style="width:${rate}%"></div>
          </div>
          <span class="topic-result-count">${stats.correct}/${stats.total}</span>
        </div>
      `;
    }).join("");
  const review = answers
    .filter((answer) => !answer.correct)
    .map(({ question, choice }) => `
      <div class="review-item">
        <strong>${escapeHtml(question.question)}</strong>
        <p>You chose: ${escapeHtml(question.options[choice])}. <span class="review-answer">Correct: ${escapeHtml(question.options[question.answer])}.</span> ${escapeHtml(question.explanation)}</p>
      </div>
    `).join("");
  const previousRound = previous.at(-1);
  let trendText = "";
  if (previousRound) {
    const oldRate = Math.round((previousRound.score / previousRound.total) * 100);
    const difference = percent - oldRate;
    trendText = difference > 0
      ? ` Up ${difference} percentage points from your previous round (${oldRate}%).`
      : difference < 0
        ? ` ${Math.abs(difference)} percentage points below your previous round (${oldRate}%). Use your focus tip to guide the next one.`
        : ` You matched your previous round (${oldRate}%).`;
  } else {
    trendText = " This is your baseline. Play another round to see how your score changes.";
  }

  app.innerHTML = `
    <section class="results-layout" aria-label="Quiz results">
      <div class="results-heading">
        <p class="eyebrow">Chapter complete</p>
        <h1 class="results-title">Your story so far</h1>
        <p class="results-subtitle">${escapeHtml(result.topic)} · ${result.total} questions</p>
      </div>
      <div class="score-card">
        <div class="score-ring" style="--score-angle:${percent * 3.6}deg" role="img" aria-label="${percent} percent score">
          <div class="score-ring-inner"><span class="score-number">${percent}%</span><span class="score-caption">${result.score} of ${result.total} correct</span></div>
        </div>
        <div class="score-message">
          <h2>${headline}</h2>
          <p>${summary}${trendText}</p>
        </div>
      </div>
      <div class="result-section">
        <h2 class="section-title">Your knowledge by era</h2>
        <div class="topic-results">${topicRows}</div>
      </div>
      <div class="result-section">
        <div class="insight-card">
          <strong>${escapeHtml(insight.title)}</strong>
          <p>${escapeHtml(insight.text)}</p>
        </div>
      </div>
      ${review ? `
        <div class="result-section">
          <h2 class="section-title">A closer look at missed questions</h2>
          <div class="review-list">${review}</div>
        </div>
      ` : ""}
      <div class="results-actions">
        <button class="primary-button" id="play-again" type="button">Play another round <span class="button-arrow" aria-hidden="true">→</span></button>
        <button class="secondary-button" id="back-home" type="button">Back to chapters</button>
      </div>
    </section>
  `;
  app.querySelector("#play-again").addEventListener("click", startQuiz);
  app.querySelector("#back-home").addEventListener("click", renderHome);
}

renderHome();
