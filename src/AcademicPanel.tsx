import { useEffect, useState } from "react";
import "./AcademicPanel.css";

type Task = {
  id: number;
  title: string;
  subject: string;
  type: string;
  xp: number;
  done: boolean;
};

const defaultTasks: Task[] = [
  {
    id: 1,
    title: "Understand one concept",
    subject: "Mathematics",
    type: "Concept",
    xp: 20,
    done: false,
  },
  {
    id: 2,
    title: "Solve 3 previous-year questions",
    subject: "Programming",
    type: "PYQ",
    xp: 30,
    done: false,
  },
  {
    id: 3,
    title: "Write one exam-style answer",
    subject: "Theory",
    type: "Writing",
    xp: 25,
    done: false,
  },
  {
    id: 4,
    title: "Revise yesterday's topic",
    subject: "Revision",
    type: "Revision",
    xp: 15,
    done: false,
  },
  {
    id: 5,
    title: "Attempt a weekly practice test",
    subject: "General",
    type: "Test",
    xp: 50,
    done: false,
  },
  {
    id: 6,
    title: "Correct previous mistakes",
    subject: "General",
    type: "Mistakes",
    xp: 30,
    done: false,
  },
];

function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(
      "levelup-academic-v1"
    );

    return saved
      ? JSON.parse(saved)
      : defaultTasks;
  } catch {
    return defaultTasks;
  }
}

export default function AcademicPanel() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [type, setType] = useState("Concept");
  const [semester, setSemester] = useState(4);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "levelup-academic-v1",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const completed = tasks.filter((task) => task.done);

  const xp = completed.reduce(
    (total, task) => total + task.xp,
    0
  );

  const coins = completed.length * 10;
  const level = Math.floor(xp / 100) + 1;
  const progress = xp % 100;

  const completion =
    tasks.length === 0
      ? 0
      : Math.round(
          (completed.length / tasks.length) * 100
        );

  function toggleTask(id: number) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  function addTask() {
    if (!title.trim()) return;

    const rewards: Record<string, number> = {
      Concept: 20,
      PYQ: 30,
      Writing: 25,
      Revision: 15,
      Test: 50,
      Mistakes: 30,
    };

    setTasks((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: title.trim(),
        subject,
        type,
        xp: rewards[type] ?? 20,
        done: false,
      },
    ]);

    setTitle("");
  }

  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.done;
    if (filter === "Completed") return task.done;
    return true;
  });

  return (
    <section className="academic-panel">
      <p className="academic-kicker">
        ★ ACADEMIC COMEBACK MODE
      </p>

      <h1>THE COMEBACK QUEST</h1>

      <p>
        Semester 4–8. Build concepts, practice PYQs,
        revise and track your academic progress.
      </p>

      <div className="academic-stats">
        <div>
          <small>LEVEL</small>
          <strong>LV.{level}</strong>
        </div>

        <div>
          <small>EXPERIENCE</small>
          <strong>{xp} XP</strong>
        </div>

        <div>
          <small>COINS</small>
          <strong>{coins}</strong>
        </div>

        <div>
          <small>MISSIONS</small>
          <strong>
            {completed.length}/{tasks.length}
          </strong>
        </div>
      </div>

      <div className="academic-progress">
        <div>
          <span>NEXT LEVEL</span>
          <span>{progress}/100 XP</span>
        </div>

        <div className="academic-track">
          <div style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2>WORLD MAP</h2>

      <div className="academic-worlds">
        {[4, 5, 6, 7, 8].map((sem) => (
          <button
            key={sem}
            className={
              semester === sem ? "selected-world" : ""
            }
            onClick={() => setSemester(sem)}
          >
            <span>WORLD 0{sem - 3}</span>
            <strong>SEM {sem}</strong>
            <small>
              {sem === 4
                ? "CURRENT"
                : "VIEW WORLD"}
            </small>
          </button>
        ))}
      </div>

      <h2>ACADEMIC TARGETS</h2>

      <div className="academic-targets">
        <div>
          <small>SEMESTER SGPA GOAL</small>
          <strong>9.5+</strong>
        </div>

        <div>
          <small>FINAL CGPA GOAL</small>
          <strong>8.65+</strong>
        </div>

        <div>
          <small>EXTERNAL IDEAL</small>
          <strong>50+/60</strong>
        </div>

        <div>
          <small>INTERNAL TARGET</small>
          <strong>35+/40</strong>
        </div>

        <div>
          <small>KT TARGET</small>
          <strong>ZERO</strong>
        </div>

        <div>
          <small>MISSION PROGRESS</small>
          <strong>{completion}%</strong>
        </div>
      </div>

      <h2>CREATE A MISSION</h2>

      <div className="academic-form">
        <input
          placeholder="Enter study mission..."
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          onKeyDown={(event) => {
            if (event.key === "Enter") addTask();
          }}
        />

        <select
          value={subject}
          onChange={(event) =>
            setSubject(event.target.value)
          }
        >
          <option>Mathematics</option>
          <option>Programming</option>
          <option>Algorithms</option>
          <option>Theory</option>
          <option>AI & Data Science</option>
          <option>Revision</option>
          <option>General</option>
        </select>

        <select
          value={type}
          onChange={(event) =>
            setType(event.target.value)
          }
        >
          <option>Concept</option>
          <option>PYQ</option>
          <option>Writing</option>
          <option>Revision</option>
          <option>Test</option>
          <option>Mistakes</option>
        </select>

        <button onClick={addTask}>+ ADD QUEST</button>
      </div>

      <h2>MISSION BOARD</h2>

      <div className="academic-filters">
        {["All", "Pending", "Completed"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="academic-tasks">
        {visibleTasks.length === 0 && (
          <p>No missions in this category.</p>
        )}

        {visibleTasks.map((task) => (
          <div
            key={task.id}
            className={`academic-task ${
              task.done ? "task-complete" : ""
            }`}
          >
            <button
              className="task-check"
              onClick={() => toggleTask(task.id)}
              aria-label={
                task.done
                  ? "Undo mission"
                  : "Complete mission"
              }
            >
              {task.done ? "✓" : ""}
            </button>

            <div className="task-info">
              <strong>{task.title}</strong>
              <small>
                {task.subject} · {task.type}
              </small>
            </div>

            <strong>+{task.xp} XP</strong>

            <button
              className="task-delete"
              onClick={() => deleteTask(task.id)}
              aria-label="Delete mission"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <p className="academic-footer">
        ★ EVERY LITTLE VICTORY COUNTS ★
      </p>
    </section>
  );
}