import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { aiItems, alphabet, letterRules, practiceTests, sounds } from "./data";
import "./styles.css";

const phonemes = {
  alphabet: '<iframe src="/embed/alphabet"></iframe>',
  sounds: '<iframe src="/embed/sounds"></iframe>',
  letters: '<iframe src="/embed/letters"></iframe>',
  other: '<iframe src="/embed/custom"></iframe>',
};

function speak(text) {
  if (!("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function Header({ activePanel, onNavigate }) {
  const links = [
    ["theory", "Теория"],
    ["practice", "Практика"],
    ["ai", "ИИ-тренажер"],
  ];

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Phonetics Lab">
        <span className="brand-mark">θ</span>
        <span>
          <strong>Phonetics Lab</strong>
          <small>English AI Trainer</small>
        </span>
      </a>

      <nav className="main-nav" aria-label="Главная навигация">
        {links.map(([panel, label]) => (
          <button
            className={activePanel === panel ? "active" : ""}
            key={panel}
            type="button"
            onClick={() => onNavigate(panel)}
          >
            {label}
          </button>
        ))}
      </nav>

      <button className="header-cta" type="button" onClick={() => onNavigate("ai")}>
        Начать
      </button>
    </header>
  );
}

function ThroatHologram({ score }) {
  return (
    <div className="stage" aria-label="Голографическая модель горла и голосовых связок">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="sound-wave wave-one" />
      <div className="sound-wave wave-two" />

      <div className="throat-hologram">
        <svg viewBox="0 0 360 500" role="img" aria-label="Голограмма горла">
          <defs>
            <linearGradient id="tubeGradient" x1="0" x2="1">
              <stop offset="0%" stopColor="#76f8ff" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#f6fdff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#36b7ff" stopOpacity="0.28" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#4de7ff" />
              <stop offset="100%" stopColor="#0c3e77" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse cx="180" cy="85" rx="82" ry="50" fill="none" stroke="#8ff7ff" strokeWidth="3" opacity="0.75" />
          <path
            className="tube"
            d="M138 120 C132 180 128 248 132 330 C136 410 154 456 180 456 C206 456 224 410 228 330 C232 248 228 180 222 120"
            fill="url(#tubeGradient)"
            stroke="#8ff7ff"
            strokeWidth="3"
          />
          <path d="M112 142 C75 187 65 260 93 330" fill="none" stroke="#35c7ff" strokeWidth="2" opacity="0.35" />
          <path d="M248 142 C285 187 295 260 267 330" fill="none" stroke="#35c7ff" strokeWidth="2" opacity="0.35" />
          <g className="vocal-cords" filter="url(#softGlow)">
            <ellipse cx="180" cy="260" rx="68" ry="42" fill="url(#glow)" opacity="0.58" />
            <path className="cord cord-left" d="M122 255 C148 238 168 237 180 260 C166 280 144 285 122 268" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
            <path className="cord cord-right" d="M238 255 C212 238 192 237 180 260 C194 280 216 285 238 268" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
            <path d="M138 300 C165 318 195 318 222 300" fill="none" stroke="#7df8ff" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g className="phoneme-particles">
            <text x="88" y="225">æ</text>
            <text x="250" y="220">ʃ</text>
            <text x="98" y="340">θ</text>
            <text x="240" y="355">ŋ</text>
            <text x="167" y="170">iː</text>
          </g>
        </svg>
        <div className="pulse-ring" />
      </div>

      <div className="score-chip">
        <span>Pronunciation score</span>
        <strong>{score.toFixed(1)}</strong>
      </div>
    </div>
  );
}

function TheoryPanel({ active }) {
  return (
    <article className={`panel glass-panel ${active ? "active" : ""}`} id="theory">
      <div className="panel-top">
        <span className="panel-icon">A</span>
        <div>
          <p className="eyebrow">Module 01</p>
          <h2>Теория</h2>
        </div>
      </div>
      <p>Алфавит, транскрипционные знаки, аудио и правила чтения букв.</p>
      <div className="theory-scroll">
        <section className="theory-block">
          <h3>Алфавит с транскрипцией</h3>
          <div className="data-grid alphabet-data">
            {alphabet.map((item) => (
              <button key={item.letter} type="button" onClick={() => speak(item.audioText)}>
                <strong>{item.letter}</strong>
                <span>{item.transcription}</span>
                <small>{item.example} 🔊</small>
              </button>
            ))}
          </div>
        </section>

        <section className="theory-block">
          <h3>Звуки: гласные</h3>
          <div className="sound-table">
            {sounds.vowels.map((item) => (
              <button key={item.symbol} type="button" onClick={() => speak(item.audioText)}>
                <strong>{item.symbol}</strong>
                <span>{item.word}</span>
                <small>{item.rule}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="theory-block">
          <h3>Звуки: согласные</h3>
          <div className="sound-table">
            {sounds.consonants.map((item) => (
              <button key={item.symbol} type="button" onClick={() => speak(item.audioText)}>
                <strong>{item.symbol}</strong>
                <span>{item.word}</span>
                <small>{item.rule}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="theory-block">
          <h3>Буквы: правила чтения</h3>
          <div className="letter-rule-columns">
            {Object.entries(letterRules).map(([group, blocks]) => (
              <div key={group}>
                <h4>{group === "vowels" ? "Гласные буквы" : "Согласные буквы"}</h4>
                {blocks.map((block) => (
                  <div className="letter-card" key={block.letter}>
                    <strong>{block.letter}</strong>
                    {block.rows.map((row) => (
                      <button key={`${block.letter}-${row.rule}`} type="button" onClick={() => speak(row.words[0])}>
                        <span>{row.rule}</span>
                        <b>{row.transcription}</b>
                        <small>{row.words.join(", ")} 🔊</small>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mini-wave" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
      </div>
    </article>
  );
}

function PracticePanel({
  active,
  currentTest,
  testIndex,
  selectedAnswer,
  selectedModule,
  onAnswer,
  onModuleChange,
  onNext,
  onPrev,
}) {
  return (
    <article className={`panel glass-panel ${active ? "active" : ""}`} id="practice">
      <div className="panel-top">
        <span className="panel-icon">✓</span>
        <div>
          <p className="eyebrow">Module 02</p>
          <h2>Практика</h2>
        </div>
      </div>
      <p>Тесты 1 правильный ответ из 4: звук, транскрипция, слово и обратные задания.</p>
      <div className="quiz-card">
        <button className="audio-pill" type="button" onClick={() => speak(currentTest.audioText)}>
          ▶ {currentTest.type}
        </button>
        <span className="quiz-counter">Тест {testIndex + 1} / {practiceTests.length}</span>
        <h3>{currentTest.prompt}</h3>
        <p>{currentTest.question}</p>
        <div className="answers">
          {currentTest.answers.map((answer) => (
            <button
              className={[
                selectedAnswer === answer ? "selected" : "",
                selectedAnswer && answer === currentTest.correct ? "correct" : "",
                selectedAnswer === answer && answer !== currentTest.correct ? "wrong" : "",
              ].join(" ")}
              key={answer}
              type="button"
              onClick={() => onAnswer(answer)}
            >
              {answer}
            </button>
          ))}
        </div>
        <div className="quiz-nav">
          <button type="button" onClick={onPrev}>← предыдущий тест</button>
          <button type="button" onClick={onNext}>следующий тест →</button>
        </div>
      </div>
      <div className="admin-box">
        <div>
          <strong>Embed / admin окно</strong>
          <p>В демо-версии админ может переключать блок теста. Редактирование можно подключить к базе позже.</p>
        </div>
      </div>
      <div className="embed-switcher">
        {Object.keys(phonemes).map((module) => (
          <button
            className={`tab ${selectedModule === module ? "active" : ""}`}
            key={module}
            type="button"
            onClick={() => onModuleChange(module)}
          >
            {module}
          </button>
        ))}
      </div>
      <code>{phonemes[selectedModule]}</code>
    </article>
  );
}

function AiPanel({
  active,
  tip,
  score,
  aiCategory,
  aiPhrase,
  showScore,
  showComment,
  isAiLoading,
  onCategoryChange,
  onPhraseChange,
  onToggleScore,
  onToggleComment,
  onAiCheck,
}) {
  return (
    <article className={`panel glass-panel ${active ? "active" : ""}`} id="ai">
      <div className="panel-top">
        <span className="panel-icon">AI</span>
        <div>
          <p className="eyebrow">Module 03</p>
          <h2>ИИ-тренажер</h2>
        </div>
      </div>
      <p>Главный тренажер: послушай, повтори, получи оценку 0-10 и комментарий ИИ.</p>
      <div className="ai-controls">
        <label>
          Выбор блока
          <select value={aiCategory} onChange={(event) => onCategoryChange(event.target.value)}>
            {Object.keys(aiItems).map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Материал
          <select value={aiPhrase} onChange={(event) => onPhraseChange(event.target.value)}>
            {aiItems[aiCategory].map((phrase) => (
              <option key={phrase}>{phrase}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="repeat-box">
        <span>Окошко «послушай и повтори»</span>
        <strong>{aiPhrase}</strong>
        <div>
          <button type="button" onClick={() => speak(aiPhrase)}>▶ Послушать</button>
          <button type="button" onClick={onAiCheck} disabled={isAiLoading}>
            {isAiLoading ? "ИИ проверяет..." : "Повторил — оценить"}
          </button>
        </div>
      </div>
      <div className="toggles">
        <label>
          <input type="checkbox" checked={showScore} onChange={onToggleScore} />
          показывать оценку
        </label>
        <label>
          <input type="checkbox" checked={showComment} onChange={onToggleComment} />
          показывать комментарий
        </label>
      </div>
      <div className="ai-card">
        <div className="ai-avatar" aria-hidden="true">
          <div className="face">
            <span />
            <span />
          </div>
        </div>
        <div className={`ai-dialog ${showComment ? "" : "muted-dialog"}`}>
          <strong>Совет ИИ</strong>
          <p>{showComment ? tip : "Комментарий ИИ отключен."}</p>
        </div>
      </div>
      {showScore && (
        <div className="rating">
          <span>0</span>
          <div className="rating-track">
            <div style={{ width: `${score * 10}%` }} />
          </div>
          <span>10</span>
        </div>
      )}
    </article>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <div className="brand footer-brand">
          <span className="brand-mark">θ</span>
          <span>
            <strong>Phonetics Lab</strong>
            <small>Фонетика, практика и ИИ-оценка</small>
          </span>
        </div>
        <p>Концепт интерактивного тренажера английского произношения.</p>
      </div>
      <div className="footer-links">
        <a href="#theory">Теория</a>
        <a href="#practice">Практика</a>
        <a href="#ai">ИИ-тренажер</a>
      </div>
      <div className="footer-meta">
        <span>Vite + React</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
}

function App() {
  const [activePanel, setActivePanel] = useState("practice");
  const [selectedPhoneme, setSelectedPhoneme] = useState("/θ/");
  const [selectedModule, setSelectedModule] = useState("alphabet");
  const [testIndex, setTestIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(8);
  const [tip, setTip] = useState("Выберите категорию и фразу, затем нажмите 'Повторил — оценить'.");
  const [aiCategory, setAiCategory] = useState("Звуки");
  const [aiPhrase, setAiPhrase] = useState(aiItems["Звуки"][0]);
  const [showScore, setShowScore] = useState(true);
  const [showComment, setShowComment] = useState(true);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const phonemeButtons = useMemo(() => Object.keys(phonemes), []);
  const currentTest = practiceTests[testIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setScore((currentScore) => {
        const nextScore = currentScore + (Math.random() - 0.5) * 0.14;
        return Math.max(7.4, Math.min(9.6, nextScore));
      });
    }, 2500);

    return () => window.clearInterval(timer);
  }, []);

  function navigateTo(panel) {
    setActivePanel(panel);
    window.setTimeout(() => {
      document.getElementById(panel)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
  }

  function choosePhoneme(phoneme) {
    setSelectedPhoneme(phoneme);
    setActivePanel("practice");
  }

  function handleAnswer(answer) {
    const isCorrect = answer === currentTest.correct;
    setSelectedAnswer(answer);
    setTip(
      isCorrect
        ? "Отлично: ответ верный. Повторите звук вслух для закрепления."
        : "Почти. Послушайте звук еще раз и сравните положение языка."
    );
    setScore(isCorrect ? 9.4 : 6.2);
    setActivePanel("ai");
  }

  function nextTest() {
    setSelectedAnswer("");
    setTestIndex((current) => (current + 1) % practiceTests.length);
  }

  function prevTest() {
    setSelectedAnswer("");
    setTestIndex((current) => (current - 1 + practiceTests.length) % practiceTests.length);
  }

  function changeAiCategory(category) {
    setAiCategory(category);
    setAiPhrase(aiItems[category][0]);
  }

  async function requestAiFeedback() {
    setIsAiLoading(true);

    try {
      const response = await fetch("http://localhost:8787/api/gemini-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: aiCategory,
          phrase: aiPhrase,
          transcript: "Пользователь нажал кнопку оценки в тренажере.",
        }),
      });
      const data = await response.json();
      setScore(Number(data.score || 0));
      setTip(data.comment || "ИИ не вернул комментарий.");
    } catch {
      setScore(8);
      setTip("API-сервер не запущен. Запустите npm run dev и добавьте GEMINI_API_KEY в .env.");
    } finally {
      setIsAiLoading(false);
      setActivePanel("ai");
    }
  }

  return (
    <div className="scene" id="top">
      <div className="noise" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="grid" />

      <Header activePanel={activePanel} onNavigate={navigateTo} />

      <main>
        <section className="hero-content">
          <div className="hero-copy">
            <div className="badge">Interactive English Phonetics</div>
            <h1>Веб-тренажер произношения с голографическим ИИ</h1>
            <p>
              Изучайте английские звуки, транскрипцию и артикуляцию через живую визуализацию,
              тесты, аудиоволны и персональные рекомендации ИИ.
            </p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => navigateTo("ai")}>
                Запустить тренировку
              </button>
              <button className="ghost-button" type="button" onClick={() => navigateTo("practice")}>
                Посмотреть практику
              </button>
            </div>
          </div>

          <ThroatHologram score={score} />
        </section>

        <section className="panels" aria-label="Модули тренажера">
          <TheoryPanel active={activePanel === "theory"} />
          <PracticePanel
            active={activePanel === "practice"}
            currentTest={currentTest}
            testIndex={testIndex}
            selectedAnswer={selectedAnswer}
            onAnswer={handleAnswer}
            selectedModule={selectedModule}
            onNext={nextTest}
            onPrev={prevTest}
            onModuleChange={(module) => {
              setSelectedModule(module);
              setActivePanel("practice");
            }}
          />
          <AiPanel
            active={activePanel === "ai"}
            tip={tip}
            score={score}
            aiCategory={aiCategory}
            aiPhrase={aiPhrase}
            showScore={showScore}
            showComment={showComment}
            isAiLoading={isAiLoading}
            onCategoryChange={changeAiCategory}
            onPhraseChange={setAiPhrase}
            onToggleScore={() => setShowScore((value) => !value)}
            onToggleComment={() => setShowComment((value) => !value)}
            onAiCheck={requestAiFeedback}
          />
        </section>

        <section className="trainer-console">
          <div>
            <p className="eyebrow">Live Interaction</p>
            <h2>Выберите звук и получите визуальную подсказку</h2>
          </div>
          <div className="phoneme-controls">
            {phonemeButtons.map((phoneme) => (
              <button
                className={selectedPhoneme === phoneme ? "active" : ""}
                key={phoneme}
                type="button"
                onClick={() => choosePhoneme(phoneme)}
              >
                {phoneme}
              </button>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
