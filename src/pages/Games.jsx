import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import "./Games.css";

// Backup list used if the backend is offline
const FALLBACK_ANIMES = [
  { _id: "1", name: "One Piece", genre: "Action", poster: "/posters/blackclover.webp", desc: "A young pirate sets sail to find the ultimate treasure." },
  { _id: "2", name: "Jujutsu Kaisen", genre: "Action", poster: "/posters/bleach.webp", desc: "A student joins sorcerers to battle powerful curses." },
  { _id: "3", name: "Black Clover", genre: "Fantasy", poster: "/posters/blackclover.webp", desc: "Born without magic, Asta strives to become Wizard King." },
  { _id: "4", name: "Bleach", genre: "Supernatural", poster: "/posters/bleach.webp", desc: "Ichigo gains Soul Reaper powers to fight evil Hollows." },
  { _id: "5", name: "Chainsaw Man", genre: "Dark Fantasy", poster: "/posters/chain.webp", desc: "Denji merges with his chainsaw devil to hunt devils." },
  { _id: "6", name: "Tokyo Ghoul", genre: "Thriller", poster: "/posters/tokoyo.webp", desc: "Ken Kaneki becomes a half-ghoul in a hidden world." },
];

const GAMES_LIST = [
  { id: "quiz", title: "Guess the Anime", badge: "Trivia", desc: "Read the clue and guess the anime title." },
  { id: "memory", title: "Anime Memory Match", badge: "Puzzle", desc: "Flip cards and match all 6 anime poster pairs." },
  { id: "arcade", title: "Fast Tap Challenge", badge: "Arcade", desc: "Tap as many targets as you can in 20 seconds." },
];

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function buildOptions(list, index) {
  const target = list[index % list.length];
  const others = shuffle(list.filter((m) => m.name !== target.name)).slice(0, 3);
  return shuffle([target.name, ...others.map((o) => o.name)]);
}

function getRandomPosition() {
  return {
    top: 15 + Math.floor(Math.random() * 68),
    left: 10 + Math.floor(Math.random() * 78),
  };
}

// 1. Mini Game: Guess the Anime
function AnimeQuizGame({ items }) {
  const list = items.length >= 4 ? items : FALLBACK_ANIMES;
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState(() => buildOptions(list, 0));
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const current = list[index % list.length];

  const handleAnswer = (choice) => {
    if (selected) return;
    setSelected(choice);
    if (choice === current.name) {
      setScore((s) => s + 10);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    const next = index + 1;
    setIndex(next);
    setOptions(buildOptions(list, next));
    setSelected("");
  };

  return (
    <div className="game-stage">
      <div className="game-stats">
        <span>Score: <strong>{score}</strong></span>
        <span>Streak: <strong>{streak}🔥</strong></span>
      </div>

      <div className="quiz-card">
        <div className={`quiz-poster-box ${selected ? "revealed" : ""}`}>
          <img src={current.poster} alt="Mystery Anime" />
        </div>

        <div className="quiz-info">
          <span className="quiz-tag">{current.genre || "Anime"}</span>
          <p className="quiz-clue">{current.desc}</p>

          <div className="quiz-options">
            {options.map((opt) => {
              let btnClass = "quiz-option-btn";
              if (selected && opt === current.name) btnClass += " correct";
              else if (selected && opt === selected) btnClass += " wrong";

              return (
                <button key={opt} type="button" className={btnClass} onClick={() => handleAnswer(opt)}>
                  {opt}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="quiz-footer">
              <p className={selected === current.name ? "win-text" : "lose-text"}>
                {selected === current.name ? "Correct! +10 points" : `Oops! It was ${current.name}`}
              </p>
              <button type="button" className="game-primary-btn" onClick={handleNext}>
                Next Anime →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 2. Mini Game: Memory Card Match
function MemoryMatchGame({ items }) {
  const createDeck = () => {
    const source = (items.length >= 6 ? items : FALLBACK_ANIMES).slice(0, 6);
    const pairs = [...source, ...source].map((item, idx) => ({
      id: `${item.name}-${idx}`,
      name: item.name,
      poster: item.poster,
    }));
    return shuffle(pairs);
  };

  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(cards[idx].name)) {
      return;
    }

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;

      if (cards[first].name === cards[second].name) {
        setMatched((prev) => [...prev, cards[first].name]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  const handleRestart = () => {
    setCards(createDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div className="game-stage">
      <div className="game-stats">
        <span>Pairs: <strong>{matched.length} / 6</strong></span>
        <span>Moves: <strong>{moves}</strong></span>
        <button type="button" className="game-secondary-btn" onClick={handleRestart}>
          Restart
        </button>
      </div>

      {matched.length === 6 && (
        <p className="win-banner">You matched all 6 pairs in {moves} moves!</p>
      )}

      <div className="memory-grid">
        {cards.map((card, idx) => {
          const isOpen = flipped.includes(idx) || matched.includes(card.name);
          return (
            <button
              key={card.id}
              type="button"
              className={`memory-card ${isOpen ? "open" : ""}`}
              onClick={() => handleFlip(idx)}
            >
              {isOpen ? <img src={card.poster} alt={card.name} /> : <span className="memory-back">N</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 3. Mini Game: Fast Tap Challenge
function TargetTapGame() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [bestScore, setBestScore] = useState(() => Number(localStorage.getItem("netflix_game_best") || 0));
  const [pos, setPos] = useState({ top: 45, left: 45 });

  // Countdown timer while game is active
  useEffect(() => {
    if (!playing) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [playing]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setPlaying(true);
    setPos(getRandomPosition());
  };

  const handleHit = () => {
    if (!playing) return;
    const nextScore = score + 1;
    setScore(nextScore);
    setPos(getRandomPosition());

    if (nextScore > bestScore) {
      setBestScore(nextScore);
      localStorage.setItem("netflix_game_best", String(nextScore));
    }
  };

  return (
    <div className="game-stage">
      <div className="game-stats">
        <span>Score: <strong>{score}</strong></span>
        <span>Time: <strong>{timeLeft}s</strong></span>
        <span>Best: <strong>{bestScore}</strong></span>
      </div>

      <div className="arcade-arena">
        {playing ? (
          <button
            type="button"
            className="arcade-target"
            style={{ top: `${pos.top}%`, left: `${pos.left}%` }}
            onClick={handleHit}
          >
            ⚡
          </button>
        ) : (
          <div className="arcade-overlay">
            <h3>{timeLeft === 0 ? `Time's Up! Score: ${score}` : "Fast Tap Challenge"}</h3>
            <p>Click the red target as many times as you can in 20 seconds!</p>
            <button type="button" className="game-primary-btn" onClick={startGame}>
              {timeLeft === 0 ? "Play Again" : "Start Game"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Main Games Page
function Games() {
  const [activeGame, setActiveGame] = useState("quiz");
  const [animes, setAnimes] = useState([]);

  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setAnimes(Array.isArray(res.data) ? res.data : []))
      .catch(() => setAnimes([]));
  }, []);

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="page-header">
          <h1>Netflix Games</h1>
          <p className="page-subtitle">Play anime trivia, puzzle, and arcade mini-games</p>
        </div>

        <div className="game-selector-grid">
          {GAMES_LIST.map((game) => (
            <button
              key={game.id}
              type="button"
              className={`game-selector-card ${activeGame === game.id ? "active" : ""}`}
              onClick={() => setActiveGame(game.id)}
            >
              <span className="game-badge">{game.badge}</span>
              <h3>{game.title}</h3>
              <p>{game.desc}</p>
            </button>
          ))}
        </div>

        {activeGame === "quiz" && <AnimeQuizGame key={animes.length} items={animes} />}
        {activeGame === "memory" && <MemoryMatchGame key={animes.length} items={animes} />}
        {activeGame === "arcade" && <TargetTapGame />}
      </div>
    </div>
  );
}

export default Games;
