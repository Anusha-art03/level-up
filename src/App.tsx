import { useEffect, useState } from "react";
import {
  Trophy, Flame, Target, BookOpen, Swords,
  LayoutDashboard, BarChart3, CheckCircle2,
  Plus, Trash2, Map, Star, Coins, Lock,
  Crown, Zap, ScrollText, CalendarDays
} from "lucide-react";

import "./App.css";
import AcademicPanel from "./AcademicPanel";
import DailyQuests from "./DailyQuests";
import Syllabus from "./Syllabus";

type Quest = {
  id: string;
  title: string;
  subject: string;
  xp: number;
  completed: boolean;
  date: string;
};

type Boss = {
  id: number;
  title: string;
  defeated: boolean;
};

const subjects = [
  "Computational Theory",
  "Database Management System",
  "Operating System",
  "Multidisciplinary Minor",
  "Open Elective",
  "Other"
];

const worlds = [
  { sem: 4, name: "The Comeback Meadow", icon: "🌱" },
  { sem: 5, name: "The Forest of Focus", icon: "🌳" },
  { sem: 6, name: "The Crystal Caves", icon: "💎" },
  { sem: 7, name: "The Mountain of Mastery", icon: "⛰️" },
  { sem: 8, name: "The Victory Kingdom", icon: "🏰" }
];

function getToday() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1)
    .padStart(2, "0");
  const day = String(date.getDate())
    .padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateKey() {
  return getToday();
}

function getYesterday() {
  const date = new Date();
  date.setDate(date.getDate() - 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1)
    .padStart(2, "0");
  const day = String(date.getDate())
    .padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const initialQuests: Quest[] = [
  {
    id: "1",
    title: "Master one concept",
    subject: "Computational Theory",
    xp: 20,
    completed: false,
    date: getToday()
  },
  {
    id: "2",
    title: "Solve 3 PYQs",
    subject: "Database Management System",
    xp: 30,
    completed: false,
    date: getToday()
  },
  {
    id: "3",
    title: "Write one exam answer",
    subject: "Operating System",
    xp: 25,
    completed: false,
    date: getToday()
  },
  {
    id: "4",
    title: "Revise yesterday's topic",
    subject: "Multidisciplinary Minor",
    xp: 15,
    completed: false,
    date: getToday()
  },
  {
    id: "5",
    title: "Complete one learning activity",
    subject: "Open Elective",
    xp: 20,
    completed: false,
    date: getToday()
  }
];

const initialBosses: Boss[] = [
  {
    id: 1,
    title: "Weekly Concept Challenge",
    defeated: false
  },
  {
    id: 2,
    title: "PYQ Master Challenge",
    defeated: false
  },
  {
    id: 3,
    title: "Semester Mock Exam",
    defeated: false
  }
];

function loadData<T,>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function loadQuests(): Quest[] {
  try {
    const shared = localStorage.getItem(
      "levelup-shared-quests"
    );

    if (shared) {
      return JSON.parse(shared);
    }

    const journal = JSON.parse(
      localStorage.getItem("retro-quests") || "null"
    );

    const daily = JSON.parse(
      localStorage.getItem("levelup-daily-quests") || "[]"
    );

    const journalQuests: Quest[] =
      (journal ?? initialQuests).map(
        (q: any) => ({
          id: `journal-${q.id}`,
          title: q.title,
          subject: q.subject,
          xp: q.xp,
          completed: q.completed,
          date: q.date || getToday()
        })
      );

    const dailyQuests: Quest[] = daily.map(
      (q: any) => ({
        id: `daily-${q.id}`,
        title: q.task,
        subject: q.subject,
        xp: q.xp,
        completed: q.completed,
        date: q.date
      })
    );

    return [...journalQuests, ...dailyQuests];
  } catch {
    return initialQuests;
  }
}

function App() {
  const [quests, setQuests] =
    useState<Quest[]>(loadQuests);

  const [bosses, setBosses] = useState<Boss[]>(
    () => loadData("retro-bosses", initialBosses)
  );

  const [streakData, setStreakData] = useState(
    () => loadData("retro-streak", {
      count: 0,
      lastDate: ""
    })
  );

  const [title, setTitle] = useState("");

  const [subject, setSubject] =
    useState(subjects[0]);

  const [page, setPage] =
    useState<string>("dashboard");

  const [selectedWorld, setSelectedWorld] =
    useState<number | null>(null);

  const [selectedSyllabus, setSelectedSyllabus] =
    useState<string | null>(null);

  // LOCAL STORAGE

  useEffect(() => {
    localStorage.setItem(
      "levelup-shared-quests",
      JSON.stringify(quests)
    );
  }, [quests]);

  useEffect(() => {
    localStorage.setItem(
      "retro-bosses",
      JSON.stringify(bosses)
    );
  }, [bosses]);

  useEffect(() => {
    localStorage.setItem(
      "retro-streak",
      JSON.stringify(streakData)
    );
  }, [streakData]);

  // XP SYSTEM

  const questXP = quests
    .filter((q) => q.completed)
    .reduce((sum, q) => sum + q.xp, 0);

  const bossXP =
    bosses.filter((b) => b.defeated).length * 100;

  const xp = questXP + bossXP;

  const coins = Math.floor(xp / 10);

  const level = Math.floor(xp / 100) + 1;

  const progress = xp % 100;

  const completed =
    quests.filter((q) => q.completed).length;

  const rank =
    level >= 15 ? "LEGEND" :
    level >= 10 ? "DIAMOND" :
    level >= 7 ? "GOLD" :
    level >= 4 ? "SILVER" :
    "ROOKIE";

  const streak =
    streakData.lastDate === getDateKey() ||
    streakData.lastDate === getYesterday()
      ? streakData.count
      : 0;

  // STREAK SYSTEM

  function updateStreak() {
    const today = getDateKey();

    if (streakData.lastDate === today) return;

    setStreakData({
      count:
        streakData.lastDate === getYesterday()
          ? streakData.count + 1
          : 1,
      lastDate: today
    });
  }

  // QUEST SYSTEM

  function addQuest() {
    if (!title.trim()) return;

    setQuests((old) => [
      ...old,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        subject,
        xp: 20,
        completed: false,
        date: getToday()
      }
    ]);

    setTitle("");
  }

  function toggleQuest(id: string) {
    const quest = quests.find((q) => q.id === id);

    if (quest && !quest.completed) {
      updateStreak();
    }

    setQuests((old) =>
      old.map((q) =>
        q.id === id
          ? { ...q, completed: !q.completed }
          : q
      )
    );
  }

  function deleteQuest(id: string) {
    setQuests((old) =>
      old.filter((q) => q.id !== id)
    );
  }

  // BOSS SYSTEM

  function defeatBoss(id: number) {
    const boss = bosses.find((b) => b.id === id);

    if (!boss) return;

    if (!boss.defeated) {
      updateStreak();
    }

    setBosses((old) =>
      old.map((b) =>
        b.id === id
          ? { ...b, defeated: !b.defeated }
          : b
      )
    );
  }

  // ACHIEVEMENTS

  const achievements = [
    {
      icon: "🌟",
      title: "First Steps",
      description: "Complete your first quest",
      unlocked: completed >= 1
    },
    {
      icon: "🔥",
      title: "On Fire",
      description: "Reach a 3-day streak",
      unlocked: streak >= 3
    },
    {
      icon: "⚔️",
      title: "Boss Slayer",
      description: "Defeat your first boss",
      unlocked: bosses.some((b) => b.defeated)
    },
    {
      icon: "💰",
      title: "Treasure Hunter",
      description: "Earn 500 XP",
      unlocked: xp >= 500
    },
    {
      icon: "👑",
      title: "Academic Legend",
      description: "Reach level 15",
      unlocked: level >= 15
    }
  ];

  function openWorld(semester: number) {
    if (semester !== 4) return;

    setSelectedWorld(semester);
    setPage("semester-world");
  }

  function navigate(id: string) {
    setSelectedSyllabus(null);
    setPage(id);
  }

  const menu = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      id: "quests",
      label: "Quest Journal",
      icon: ScrollText
    },
    {
      id: "daily-quests",
      label: "Daily Quests",
      icon: CalendarDays
    },
    {
      id: "worlds",
      label: "World Map",
      icon: Map
    },
    {
      id: "bosses",
      label: "Boss Battles",
      icon: Swords
    },
    {
      id: "subjects",
      label: "Inventory",
      icon: BookOpen
    },
    {
      id: "achievements",
      label: "Treasures",
      icon: Trophy
    },
    {
      id: "analytics",
      label: "Player Stats",
      icon: BarChart3
    }
  ];

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">⚔</div>

          <div>
            <strong>LEVEL UP</strong>
            <small>ACADEMIC ADVENTURE</small>
          </div>
        </div>

        <div className="player-card">
          <div className="avatar">🎮</div>

          <div>
            <strong>PLAYER 01</strong>
            <small>{rank}</small>
          </div>

          <div className="mini-level">
            LV.{level}
          </div>
        </div>

        <nav>
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={
                  page === item.id ? "active" : ""
                }
                onClick={() => navigate(item.id)}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="save-status">
          <span>●</span> GAME SAVED LOCALLY
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main">

        {page === "daily-quests" ? (
          <DailyQuests
            quests={quests}
            setQuests={setQuests}
          />
        ) : page === "academic" ? (
          <AcademicPanel />
        ) : (
          <>

            {/* DASHBOARD ACADEMIC MODE */}

            {page === "dashboard" && (
              <div
                onClick={() => navigate("academic")}
                style={{
                  cursor: "pointer",
                  background: "#211044",
                  color: "#FDE047",
                  padding: "24px",
                  borderRadius: "16px",
                  marginBottom: "24px",
                  border: "3px solid #FBBF24"
                }}
              >
                <h2>★ ACADEMIC COMEBACK MODE</h2>
                <p>
                  Sem 4–8 • Track your comeback journey
                </p>
                <p>Open Academic Mode →</p>
              </div>
            )}

            {/* TOP BAR */}

            <header className="topbar">
              <div>
                <p className="eyebrow">
                  ▶ WORLD 01 / SEMESTER 04
                </p>

                <h1>
                  {page === "semester-world"
                    ? "Semester World"
                    : selectedSyllabus
                    ? selectedSyllabus
                    : menu.find(
                        (item) => item.id === page
                      )?.label}
                </h1>
              </div>

              <div className="top-rewards">
                <div className="reward">
                  <Coins size={20} />
                  {coins}
                </div>

                <div className="reward">
                  <Star size={20} />
                  {xp} XP
                </div>

                <div className="reward streak">
                  <Flame size={20} />
                  {streak}
                </div>
              </div>
            </header>

            {/* DASHBOARD */}

            {page === "dashboard" && (
              <>
                <section className="hero">
                  <div className="hero-content">
                    <span className="hero-label">
                      ✦ WORLD 01 — THE COMEBACK MEADOW
                    </span>

                    <h2>
                      YOUR NEXT LEVEL AWAITS!
                    </h2>

                    <p>
                      Small steps. Big victories.
                      Every study session moves your
                      adventure forward.
                    </p>

                    <button
                      className="primary-btn"
                      onClick={() => navigate("quests")}
                    >
                      ▶ START A QUEST
                    </button>
                  </div>

                  <div className="pixel-scene">
                    <div className="sun">☀</div>
                    <div className="cloud cloud-one">☁</div>
                    <div className="cloud cloud-two">☁</div>
                    <div className="hill hill-back" />
                    <div className="hill hill-front" />
                    <div className="scene-tree">🌳</div>
                    <div className="scene-chest">📦</div>
                    <div className="scene-grass">
                      ✿ ✧ ✿
                    </div>
                  </div>
                </section>

                <div className="stats">
                  <div className="stat-card">
                    <Star />
                    <small>TOTAL EXPERIENCE</small>
                    <h2>{xp} XP</h2>
                  </div>

                  <div className="stat-card">
                    <Flame />
                    <small>DAILY STREAK</small>
                    <h2>{streak} DAYS</h2>
                  </div>

                  <div className="stat-card">
                    <Crown />
                    <small>PLAYER RANK</small>
                    <h2>{rank}</h2>
                  </div>
                </div>

                <section className="panel level-panel">
                  <div className="section-title">
                    <div>
                      <p className="eyebrow">
                        PLAYER EXPERIENCE
                      </p>

                      <h2>LEVEL {level}</h2>
                    </div>

                    <span>{progress}/100 XP</span>
                  </div>

                  <div className="progress">
                    <div
                      style={{
                        width: `${progress}%`
                      }}
                    />
                  </div>

                  <p>Next level is waiting for you.</p>
                </section>
              </>
            )}

            {/* QUEST JOURNAL */}

            {(page === "dashboard" ||
              page === "quests") && (
              <section className="panel">
                <div className="section-title">
                  <div>
                    <p className="eyebrow">
                      MISSION BOARD
                    </p>

                    <h2>STUDY QUESTS</h2>
                  </div>

                  <Target />
                </div>

                <div className="add-quest">
                  <input
                    value={title}
                    onChange={(e) =>
                      setTitle(e.target.value)
                    }
                    placeholder="Enter your next mission..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addQuest();
                      }
                    }}
                  />

                  <select
                    value={subject}
                    onChange={(e) =>
                      setSubject(e.target.value)
                    }
                  >
                    {subjects.map((s) => (
                      <option key={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  <button
                    className="primary-btn"
                    onClick={addQuest}
                  >
                    <Plus size={18} />
                    ADD QUEST
                  </button>
                </div>

                <div className="quest-list">
                  {quests.map((q) => (
                    <div
                      className={`quest ${
                        q.completed ? "completed" : ""
                      }`}
                      key={q.id}
                    >
                      <button
                        className="check"
                        onClick={() =>
                          toggleQuest(q.id)
                        }
                        aria-label="Complete quest"
                      >
                        {q.completed && (
                          <CheckCircle2 size={22} />
                        )}
                      </button>

                      <div className="quest-info">
                        <strong>{q.title}</strong>
                        <small>{q.subject}</small>
                      </div>

                      <span className="xp">
                        +{q.xp} XP
                      </span>

                      <button
                        className="delete"
                        onClick={() =>
                          deleteQuest(q.id)
                        }
                        aria-label="Delete quest"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}

                  {quests.length === 0 && (
                    <p>
                      No quests yet.
                      Create your first mission!
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* SEMESTER WORLD */}

            {page === "semester-world" &&
              selectedWorld === 4 && (
                <section className="panel semester-world">

                  <button
                    className="primary-btn"
                    onClick={() =>
                      navigate("worlds")
                    }
                  >
                    ← BACK TO WORLD MAP
                  </button>

                  <div className="semester-banner">
                    <p className="eyebrow">
                      🌱 WORLD 01 — SEMESTER 04
                    </p>

                    <h2>
                      THE COMEBACK MEADOW
                    </h2>

                    <p>
                      Complete missions, master subjects
                      and conquer your semester.
                    </p>
                  </div>

                  <div className="semester-menu">

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("subjects")
                      }
                    >
                      📚 SUBJECTS
                    </button>

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("quests")
                      }
                    >
                      📜 QUEST JOURNAL
                    </button>

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("daily-quests")
                      }
                    >
                      📅 DAILY QUESTS
                    </button>

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("bosses")
                      }
                    >
                      ⚔️ BOSS BATTLES
                    </button>

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("achievements")
                      }
                    >
                      🏆 TREASURES
                    </button>

                    <button
                      className="semester-card"
                      onClick={() =>
                        navigate("analytics")
                      }
                    >
                      📊 WORLD PROGRESS
                    </button>

                  </div>
                </section>
              )}

            {/* WORLD MAP */}

            {page === "worlds" && (
              <section className="panel">
                <p className="eyebrow">
                  CHOOSE YOUR DESTINATION
                </p>

                <h2>THE WORLD MAP</h2>

                <div className="world-grid">
                  {worlds.map((world, index) => (
                    <div
                      className={`world-card ${
                        index !== 0 ? "locked" : ""
                      }`}
                      key={world.sem}
                      onClick={() =>
                        openWorld(world.sem)
                      }
                      style={{
                        cursor:
                          index === 0
                            ? "pointer"
                            : "not-allowed"
                      }}
                    >
                      <div className="world-icon">
                        {world.icon}
                      </div>

                      <small>
                        WORLD 0{index + 1}
                      </small>

                      <h3>{world.name}</h3>

                      <p>
                        Semester {world.sem}
                      </p>

                      <span>
                        {index === 0
                          ? "▶ CURRENT WORLD"
                          : "🔒 FUTURE WORLD"}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="world-note">
                  Future worlds are currently locked.
                  Semester progression will be
                  connected to academic milestones
                  in a later update.
                </p>
              </section>
            )}

            {/* SUBJECT INVENTORY */}

            {page === "subjects" && (
              <section className="panel">

                {selectedSyllabus ? (
                  <Syllabus
                    subject={selectedSyllabus}
                    onBack={() =>
                      setSelectedSyllabus(null)
                    }
                  />
                ) : (
                  <>
                    <div className="section-title">
                      <div>
                        <p className="eyebrow">
                          EXPLORE YOUR KNOWLEDGE
                        </p>

                        <h2>
                          SUBJECT INVENTORY
                        </h2>
                      </div>

                      <BookOpen />
                    </div>

                    {subjects.map((s) => {
                      const total = quests.filter(
                        (q) => q.subject === s
                      ).length;

                      const done = quests.filter(
                        (q) =>
                          q.subject === s &&
                          q.completed
                      ).length;

                      return (
                     <button
  type="button"
  className="inventory-item"
  key={s}
  onClick={() => setSelectedSyllabus(s)}
  style={{
    cursor: "pointer",
    width: "100%",
    textAlign: "left",
    font: "inherit",
    border: "none",
  }}
>
  <BookOpen />

  <div className="quest-info">
    <strong>{s}</strong>

    <small>
      {done}/{total} quests completed
    </small>

    <div className="progress small-progress">
      <div
        style={{
          width: `${
            total ? (done / total) * 100 : 0
          }%`,
        }}
      />
    </div>
  </div>
</button>
                      );
                    })}
                  </>
                )}
              </section>
            )}

            {/* BOSS BATTLES */}

            {page === "bosses" && (
              <section className="panel">
                <div className="section-title">
                  <div>
                    <p className="eyebrow">
                      PROVE YOUR SKILLS
                    </p>

                    <h2>BOSS BATTLES</h2>
                  </div>

                  <Swords />
                </div>

                <div className="boss-list">
                  {bosses.map((boss, index) => (
                    <div
                      className="boss-card"
                      key={boss.id}
                    >
                      <div className="boss-icon">
                        {boss.defeated
                          ? "🏆"
                          : "👾"}
                      </div>

                      <div className="quest-info">
                        <small>
                          BOSS 0{index + 1}
                        </small>

                        <strong>
                          {boss.title}
                        </strong>

                        <span>
                          Reward: 100 XP
                        </span>
                      </div>

                      <button
                        className="primary-btn"
                        onClick={() =>
                          defeatBoss(boss.id)
                        }
                      >
                        {boss.defeated
                          ? "↩ UNDO"
                          : "MARK CLEARED"}
                      </button>
                    </div>
                  ))}
                </div>

                <p className="world-note">
                  Mark a boss cleared after
                  completing the corresponding
                  study test.
                </p>
              </section>
            )}

            {/* TREASURES */}

            {page === "achievements" && (
              <section className="panel">
                <p className="eyebrow">
                  YOUR COLLECTION
                </p>

                <h2>
                  ACHIEVEMENT TREASURES
                </h2>

                <div className="achievement-grid">
                  {achievements.map((a) => (
                    <div
                      className={`achievement ${
                        a.unlocked
                          ? "unlocked"
                          : "locked"
                      }`}
                      key={a.title}
                    >
                      <div className="achievement-icon">
                        {a.unlocked
                          ? a.icon
                          : <Lock size={30} />}
                      </div>

                      <h3>{a.title}</h3>

                      <p>{a.description}</p>

                      <span>
                        {a.unlocked
                          ? "★ UNLOCKED"
                          : "LOCKED"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PLAYER STATS */}

            {page === "analytics" && (
              <section className="panel">
                <p className="eyebrow">
                  PLAYER PERFORMANCE
                </p>

                <h2>
                  YOUR ADVENTURE STATS
                </h2>

                <div className="analytics-grid">
                  <div className="stat-card">
                    <Target />

                    <small>
                      QUEST COMPLETION
                    </small>

                    <h2>
                      {quests.length
                        ? Math.round(
                            (completed /
                              quests.length) *
                              100
                          )
                        : 0}
                      %
                    </h2>
                  </div>

                  <div className="stat-card">
                    <Zap />

                    <small>TOTAL XP</small>

                    <h2>{xp}</h2>
                  </div>

                  <div className="stat-card">
                    <Swords />

                    <small>
                      BOSSES CLEARED
                    </small>

                    <h2>
                      {
                        bosses.filter(
                          (b) => b.defeated
                        ).length
                      }
                      /{bosses.length}
                    </h2>
                  </div>
                </div>

                <div className="progress">
                  <div
                    style={{
                      width: `${
                        quests.length
                          ? (completed /
                              quests.length) *
                            100
                          : 0
                      }%`
                    }}
                  />
                </div>

                <p>
                  {completed} out of {quests.length}
                  {" "}quests completed.
                </p>
              </section>
            )}

            {/* FOOTER */}

            <footer className="footer">
              ★ EVERY LITTLE VICTORY COUNTS ★
            </footer>

          </>
        )}
      </main>
    </div>
  );
}

export default App;