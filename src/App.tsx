import { useState } from "react";

// Данные для задания 1
const pairsData = {
  1: { name: "Памятник ямщику Кабакову", fact: "А. В 1743 году Кабаков был направлен работать ямщиком на Черемховский станец." },
  2: { name: "Памятник «Три драматурга»", fact: "Б. Изображает трёх писателей, сидящих и беседующих возле театра." },
  3: { name: "Скульптурная композиция «Любовь и голуби»", fact: "В. Изображает героев Василия и Надежду Кузякиных из знаменитой пьесы." },
  4: { name: "Памятник А. С. Пушкину", fact: "Г. Является копией известного московского памятника поэту, установленного на Пушкинской площади." },
  5: { name: "Памятник учителю", fact: "Д. Изображает книги, из которых растёт дерево знаний, а на переднем плане сидит сова — символ мудрости." }
};

// Данные для задания 2
const statementsData = [
  { text: "В Черемхово есть памятник ямщику Кабакову.", correct: true },
  { text: "Памятник «Любовь и голуби» изображает двух голубей на дереве.", correct: false },
  { text: "Памятник Пушкину находится рядом со школой № 8.", correct: true },
  { text: "На памятнике учителю изображена сова.", correct: true },
  { text: "Памятник «Три драматурга» посвящён трём спортсменам.", correct: false },
  { text: "Ямщик Кабаков жил в Черемхово в 1743 году.", correct: true },
  { text: "В композиции «Любовь и голуби» изображены Василий и Надежда.", correct: true },
  { text: "Памятник учителю украшен изображением большого корабля.", correct: false }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  
  // Состояние задания 1
  const [selectedCard, setSelectedCard] = useState<{ card: string; side: string; id: number } | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [task1Checked, setTask1Checked] = useState(false);
  const [task1Score, setTask1Score] = useState(0);

  // Состояние задания 2
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [task2Score, setTask2Score] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [answered, setAnswered] = useState(false);

  // Обработчик клика на карточку в задании 1
  const handleCardClick = (id: number, side: string) => {
    if (task1Checked || matchedPairs.includes(id)) return;

    if (selectedCard === null) {
      setSelectedCard({ card: `${side}-${id}`, side, id });
    } else if (selectedCard.side === side) {
      setSelectedCard({ card: `${side}-${id}`, side, id });
    } else {
      if (selectedCard.id === id) {
        setMatchedPairs([...matchedPairs, id]);
        setTask1Score(task1Score + 1);
      }
      setSelectedCard(null);
    }
  };

  // Проверка задания 1
  const handleCheckTask1 = () => {
    setTask1Checked(true);
  };

  // Повторить задание 1
  const handleRetryTask1 = () => {
    setSelectedCard(null);
    setMatchedPairs([]);
    setTask1Checked(false);
    setTask1Score(0);
  };

  // Перейти к заданию 2
  const handleNextTask = () => {
    setCurrentScreen(2);
    setCurrentQuestion(0);
    setTask2Score(0);
    setShowFeedback(false);
    setAnswered(false);
  };

  // Ответить на вопрос в задании 2
  const handleAnswer = (userAnswer: boolean) => {
    const question = statementsData[currentQuestion];
    const isCorrect = userAnswer === question.correct;
    
    if (isCorrect) {
      setTask2Score(task2Score + 1);
    }
    
    setFeedbackCorrect(isCorrect);
    setShowFeedback(true);
    setAnswered(true);
  };

  // Следующий вопрос
  const handleNextQuestion = () => {
    if (currentQuestion < 7) {
      setCurrentQuestion(currentQuestion + 1);
      setShowFeedback(false);
      setAnswered(false);
    } else {
      setCurrentScreen(3);
    }
  };

  // Начать сначала
  const handleRestart = () => {
    setCurrentScreen(1);
    setSelectedCard(null);
    setMatchedPairs([]);
    setTask1Checked(false);
    setTask1Score(0);
    setCurrentQuestion(0);
    setTask2Score(0);
    setShowFeedback(false);
    setAnswered(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #E3F2FD 0%, #FFF9C4 100%)' }}>
      {/* Декоративные элементы */}
      <svg className="decorative-element cloud animate-float absolute pointer-events-none" style={{ top: '10%', left: '5%', width: '120px', opacity: 0.3 }} viewBox="0 0 100 60">
        <ellipse cx="30" cy="35" rx="25" ry="20" fill="#87CEEB"/>
        <ellipse cx="55" cy="30" rx="30" ry="25" fill="#87CEEB"/>
        <ellipse cx="75" cy="35" rx="20" ry="18" fill="#87CEEB"/>
      </svg>

      <svg className="decorative-element cloud animate-float2 absolute pointer-events-none" style={{ top: '20%', right: '8%', width: '100px', opacity: 0.3 }} viewBox="0 0 100 60">
        <ellipse cx="30" cy="35" rx="25" ry="20" fill="#87CEEB"/>
        <ellipse cx="55" cy="30" rx="30" ry="25" fill="#87CEEB"/>
        <ellipse cx="75" cy="35" rx="20" ry="18" fill="#87CEEB"/>
      </svg>

      <svg className="decorative-element cloud animate-float3 absolute pointer-events-none" style={{ bottom: '15%', left: '10%', width: '90px', opacity: 0.3 }} viewBox="0 0 100 60">
        <ellipse cx="30" cy="35" rx="25" ry="20" fill="#87CEEB"/>
        <ellipse cx="55" cy="30" rx="30" ry="25" fill="#87CEEB"/>
        <ellipse cx="75" cy="35" rx="20" ry="18" fill="#87CEEB"/>
      </svg>

      <svg className="decorative-element star animate-twinkle absolute pointer-events-none" style={{ top: '15%', left: '20%', width: '30px', opacity: 0.3 }} viewBox="0 0 24 24">
        <polygon points="12,2 15,9 22,9 16,14 18,22 12,18 6,22 8,14 2,9 9,9" fill="#FFD700"/>
      </svg>

      <svg className="decorative-element star animate-twinkle-delay1 absolute pointer-events-none" style={{ top: '25%', right: '15%', width: '25px', opacity: 0.3 }} viewBox="0 0 24 24">
        <polygon points="12,2 15,9 22,9 16,14 18,22 12,18 6,22 8,14 2,9 9,9" fill="#FFD700"/>
      </svg>

      <svg className="decorative-element star animate-twinkle-delay2 absolute pointer-events-none" style={{ bottom: '20%', right: '20%', width: '28px', opacity: 0.3 }} viewBox="0 0 24 24">
        <polygon points="12,2 15,9 22,9 16,14 18,22 12,18 6,22 8,14 2,9 9,9" fill="#FFD700"/>
      </svg>

      <svg className="decorative-element dove animate-fly absolute pointer-events-none" style={{ top: '30%', left: '15%', width: '60px', opacity: 0.3 }} viewBox="0 0 100 80">
        <ellipse cx="50" cy="40" rx="30" ry="20" fill="white"/>
        <ellipse cx="35" cy="35" rx="15" ry="12" fill="white"/>
        <polygon points="70,40 85,35 85,45" fill="white"/>
        <circle cx="30" cy="33" r="3" fill="#333"/>
      </svg>

      <svg className="decorative-element dove animate-fly-delay absolute pointer-events-none" style={{ bottom: '25%', right: '10%', width: '50px', opacity: 0.3 }} viewBox="0 0 100 80">
        <ellipse cx="50" cy="40" rx="30" ry="20" fill="white"/>
        <ellipse cx="35" cy="35" rx="15" ry="12" fill="white"/>
        <polygon points="70,40 85,35 85,45" fill="white"/>
        <circle cx="30" cy="33" r="3" fill="#333"/>
      </svg>

      {/* Силуэты памятников */}
      <svg className="absolute pointer-events-none" style={{ left: '-50px', top: '50%', transform: 'translateY(-50%)', width: '150px', height: '300px', opacity: 0.08 }} viewBox="0 0 150 300">
        <rect x="60" y="200" width="30" height="100" fill="#666"/>
        <circle cx="75" cy="180" r="25" fill="#666"/>
        <rect x="50" y="150" width="50" height="30" fill="#666"/>
      </svg>

      <svg className="absolute pointer-events-none" style={{ right: '-50px', top: '50%', transform: 'translateY(-50%)', width: '150px', height: '300px', opacity: 0.08 }} viewBox="0 0 150 300">
        <rect x="60" y="200" width="30" height="100" fill="#666"/>
        <circle cx="75" cy="180" r="25" fill="#666"/>
        <rect x="50" y="150" width="50" height="30" fill="#666"/>
      </svg>

      {/* Основной контейнер */}
      <div className="max-w-6xl mx-auto px-5 py-5 relative z-10">
        {/* Заголовок */}
        <div className="text-center mb-8 animate-fadeInDown">
          <h1 className="text-5xl md:text-6xl font-bold mb-3" style={{ color: '#1976D2', textShadow: '3px 3px 6px rgba(0, 0, 0, 0.1)', letterSpacing: '2px' }}>
            ЗНАТОКИ ЧЕРЕМХОВО
          </h1>
          <p className="text-xl md:text-2xl text-gray-600">
            Давай познакомимся с памятниками нашего города!
          </p>
        </div>

        {/* Прогресс-бар */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-5 mb-10 p-5 bg-white rounded-3xl shadow-lg">
          <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all ${currentScreen === 1 ? 'scale-105' : ''} ${currentScreen === 1 ? 'bg-[#B2DFDB]' : currentScreen > 1 ? 'bg-[#81C784] text-white' : 'bg-gray-100'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentScreen > 1 ? 'bg-white text-[#4CAF50]' : 'bg-white text-[#1976D2]'}`}>
              1
            </div>
            <span>Найди пару</span>
          </div>
          <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl transition-all ${currentScreen === 2 ? 'scale-105' : ''} ${currentScreen === 2 ? 'bg-[#B2DFDB]' : currentScreen > 2 ? 'bg-[#81C784] text-white' : 'bg-gray-100'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${currentScreen > 2 ? 'bg-white text-[#4CAF50]' : 'bg-white text-[#1976D2]'}`}>
              2
            </div>
            <span>Верно или неверно</span>
          </div>
        </div>

        {/* Задание 1 */}
        {currentScreen === 1 && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl">
              <h2 className="text-3xl md:text-4xl text-center mb-3" style={{ color: '#1976D2' }}>
                Задание №1: «Найди пару»
              </h2>
              <p className="text-center text-lg text-gray-600 mb-8">
                Соедини каждый памятник с подходящим описанием
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 mb-8">
                {/* Левая колонка - названия */}
                <div className="flex flex-col gap-4">
                  {[1, 2, 3, 4, 5].map(id => (
                    <div
                      key={`left-${id}`}
                      onClick={() => handleCardClick(id, 'left')}
                      className={`p-5 rounded-2xl cursor-pointer transition-all min-h-[80px] flex items-center text-lg leading-relaxed ${
                        matchedPairs.includes(id) 
                          ? 'bg-[#C8E6C9] border-4 border-[#4CAF50] cursor-default' 
                          : selectedCard?.card === `left-${id}`
                          ? 'bg-[#E3F2FD] border-4 border-[#1976D2] scale-102'
                          : 'bg-[#FFF9C4] border-4 border-transparent hover:-translate-y-1 hover:shadow-lg'
                      } ${task1Checked ? 'pointer-events-none opacity-70' : ''}`}
                      style={{ background: matchedPairs.includes(id) ? '#C8E6C9' : selectedCard?.card === `left-${id}` ? '#E3F2FD' : '#FFF9C4' }}
                    >
                      {pairsData[id as keyof typeof pairsData].name}
                    </div>
                  ))}
                </div>

                {/* Правая колонка - описания */}
                <div className="flex flex-col gap-4">
                  {[3, 5, 1, 4, 2].map(id => (
                    <div
                      key={`right-${id}`}
                      onClick={() => handleCardClick(id, 'right')}
                      className={`p-5 rounded-2xl cursor-pointer transition-all min-h-[80px] flex items-center text-lg leading-relaxed ${
                        matchedPairs.includes(id) 
                          ? 'bg-[#C8E6C9] border-4 border-[#4CAF50] cursor-default' 
                          : selectedCard?.card === `right-${id}`
                          ? 'bg-[#E3F2FD] border-4 border-[#1976D2] scale-102'
                          : 'bg-[#FFF9C4] border-4 border-transparent hover:-translate-y-1 hover:shadow-lg'
                      } ${task1Checked ? 'pointer-events-none opacity-70' : ''}`}
                      style={{ background: matchedPairs.includes(id) ? '#C8E6C9' : selectedCard?.card === `right-${id}` ? '#E3F2FD' : '#FFF9C4' }}
                    >
                      {pairsData[id as keyof typeof pairsData].fact}
                    </div>
                  ))}
                </div>
              </div>

              {task1Checked && (
                <div className="text-center text-xl mb-6 p-5 rounded-2xl bg-[#E8F5E9] animate-slideUp">
                  Правильных ответов: {task1Score} из 5
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-5">
                {!task1Checked && (
                  <button
                    onClick={handleCheckTask1}
                    disabled={matchedPairs.length < 5}
                    className="px-10 py-4 text-xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: '#1976D2' }}
                  >
                    Проверить
                  </button>
                )}
                {task1Checked && (
                  <>
                    <button
                      onClick={handleRetryTask1}
                      className="px-10 py-4 text-xl font-bold rounded-3xl shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                      style={{ background: '#B2DFDB', color: '#333' }}
                    >
                      Попробовать ещё раз
                    </button>
                    <button
                      onClick={handleNextTask}
                      className="px-10 py-4 text-xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                      style={{ background: '#4CAF50' }}
                    >
                      Перейти ко второму заданию
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Задание 2 */}
        {currentScreen === 2 && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl text-center mb-3" style={{ color: '#1976D2' }}>
                Задание №2: «Верно или неверно?»
              </h2>
              <p className="text-center text-lg text-gray-600 mb-6">
                Прочитай утверждение и выбери правильный ответ
              </p>

              <div className="text-center text-xl text-gray-600 mb-4">
                Вопрос {currentQuestion + 1} из 8
              </div>
              <div className="text-center text-xl text-gray-600 mb-6">
                Правильных ответов: {task2Score}
              </div>

              <div className="text-xl md:text-2xl text-center p-10 rounded-3xl mb-8 min-h-[150px] flex items-center justify-center leading-relaxed animate-slideUp" style={{ background: '#FFDAB9' }}>
                {statementsData[currentQuestion].text}
              </div>

              {showFeedback && (
                <div className={`text-center text-xl p-6 rounded-2xl mb-6 animate-slideUp ${feedbackCorrect ? 'bg-[#C8E6C9] text-[#2E7D32]' : 'bg-[#FFCDD2] text-[#C62828]'}`}>
                  {feedbackCorrect ? 'Молодец! Правильно!' : `Неправильно. Правильный ответ: ${statementsData[currentQuestion].correct ? 'Верно' : 'Неверно'}`}
                </div>
              )}

              <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                <button
                  onClick={() => handleAnswer(true)}
                  disabled={answered}
                  className="px-12 py-6 text-2xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                  style={{ background: '#4CAF50' }}
                >
                  ВЕРНО
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  disabled={answered}
                  className="px-12 py-6 text-2xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                  style={{ background: '#F44336' }}
                >
                  НЕВЕРНО
                </button>
              </div>

              {answered && (
                <div className="flex justify-center">
                  <button
                    onClick={handleNextQuestion}
                    className="px-10 py-4 text-xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl animate-slideUp"
                    style={{ background: '#4CAF50' }}
                  >
                    {currentQuestion < 7 ? 'Следующий вопрос' : 'Показать результат'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Итоговый экран */}
        {currentScreen === 3 && (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-3xl p-10 md:p-12 shadow-xl text-center max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 animate-bounce-custom" style={{ color: '#4CAF50' }}>
                🎉 ТЫ — ЗНАТОК ЧЕРЕМХОВО! 🎉
              </h2>

              <div className="text-xl md:text-2xl leading-relaxed mb-8 text-gray-800">
                <p className="mb-3">Задание 1 «Найди пару»: <span className="font-bold">{task1Score}</span> из 5</p>
                <p className="mb-3">Задание 2 «Верно или неверно»: <span className="font-bold">{task2Score}</span> из 8</p>
              </div>

              <div className="text-3xl md:text-4xl font-bold mb-8 animate-pulse-custom" style={{ color: '#1976D2' }}>
                Всего правильных ответов: {task1Score + task2Score} из 13
              </div>

              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Поздравляем! Ты отлично знаешь памятники нашего города!<br/>
                Продолжай изучать историю Черемхово и гордиться своим городом!
              </p>

              <button
                onClick={handleRestart}
                className="px-10 py-4 text-xl font-bold rounded-3xl text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ background: '#1976D2' }}
              >
                Начать сначала
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
