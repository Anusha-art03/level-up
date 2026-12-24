import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";

import {
  CalendarDays,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
  Save,
  X,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Quest = {
  id: string;
  date: string;
  subject: string;
  title: string;
  xp: number;
  completed: boolean;
};

type DailyQuestsProps = {
  quests: Quest[];
  setQuests: Dispatch<SetStateAction<Quest[]>>;
};

function getDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1)
    .padStart(2, "0");
  const day = String(date.getDate())
    .padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`)
    .toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
}

export default function DailyQuests({
  quests,
  setQuests,
}: DailyQuestsProps) {
  const [selectedDate, setSelectedDate] =
    useState(getDate());

  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [xp, setXp] = useState(20);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);

  // Same quests as App.tsx
  const dailyQuests = quests.filter(
    (quest) => quest.date === selectedDate
  );

  const completed = dailyQuests.filter(
    (quest) => quest.completed
  ).length;

  const total = dailyQuests.length;

  const progress =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  const earnedXp = dailyQuests
    .filter((quest) => quest.completed)
    .reduce((sum, quest) => sum + quest.xp, 0);

  const totalXp = dailyQuests.reduce(
    (sum, quest) => sum + quest.xp,
    0
  );

  function resetForm() {
    setSubject("");
    setTask("");
    setXp(20);
    setEditingId(null);
    setShowForm(false);
  }

  function saveQuest() {
    if (!subject.trim() || !task.trim()) {
      alert("Enter subject and task first!");
      return;
    }

    // EDIT EXISTING SHARED QUEST
    if (editingId) {
      setQuests((previous) =>
        previous.map((quest) =>
          quest.id === editingId
            ? {
                ...quest,
                subject: subject.trim(),
                title: task.trim(),
                xp,
              }
            : quest
        )
      );
    } else {
      // ADD NEW SHARED QUEST
      const newQuest: Quest = {
        id: crypto.randomUUID(),
        date: selectedDate,
        subject: subject.trim(),
        title: task.trim(),
        xp,
        completed: false,
      };

      setQuests((previous) => [
        ...previous,
        newQuest,
      ]);
    }

    resetForm();
  }

  function toggleQuest(id: string) {
    setQuests((previous) =>
      previous.map((quest) =>
        quest.id === id
          ? {
              ...quest,
              completed: !quest.completed,
            }
          : quest
      )
    );
  }

  function editQuest(quest: Quest) {
    setSubject(quest.subject);
    setTask(quest.title);
    setXp(quest.xp);
    setEditingId(quest.id);
    setShowForm(true);
  }

  function deleteQuest(id: string) {
    if (!window.confirm("Delete this quest?")) {
      return;
    }

    setQuests((previous) =>
      previous.filter((quest) => quest.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  }

  function changeDay(offset: number) {
    const date = new Date(
      `${selectedDate}T12:00:00`
    );

    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1)
      .padStart(2, "0");
    const day = String(date.getDate())
      .padStart(2, "0");

    resetForm();
    setSelectedDate(`${year}-${month}-${day}`);
  }

  return (
    <section className="daily-planner">

      {/* HEADER */}

      <div className="daily-header">
        <div>
          <span className="daily-label">
            YOUR DAILY MISSION
          </span>

          <h2>
            <CalendarDays size={26} />
            Daily Quests
          </h2>

          <p>
            Plan tonight. Conquer tomorrow.
          </p>
        </div>

        <button
          type="button"
          className="daily-add-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          New Quest
        </button>
      </div>

      {/* DATE SELECTOR */}

      <div className="daily-date-section">
        <div className="daily-date-nav">

          <button
            type="button"
            onClick={() => changeDay(-1)}
            aria-label="Previous day"
          >
            <ChevronLeft size={20} />
          </button>

          <div>
            <strong>
              {formatDate(selectedDate)}
            </strong>

            <span>
              {selectedDate === getDate()
                ? "TODAY"
                : selectedDate === getDate(1)
                ? "TOMORROW"
                : "QUEST ARCHIVE"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => changeDay(1)}
            aria-label="Next day"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="daily-date-actions">
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => {
              resetForm();

              if (event.target.value) {
                setSelectedDate(
                  event.target.value
                );
              }
            }}
          />

          <button
            type="button"
            onClick={() => {
              resetForm();
              setSelectedDate(getDate());
            }}
          >
            Today
          </button>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setSelectedDate(getDate(1));
            }}
          >
            Tomorrow
          </button>
        </div>
      </div>

      {/* DAILY STATS */}

      <div className="daily-stats">
        <div>
          <span>COMPLETED</span>
          <strong>
            {completed}/{total}
          </strong>
        </div>

        <div>
          <span>PROGRESS</span>
          <strong>{progress}%</strong>
        </div>

        <div>
          <span>XP EARNED</span>
          <strong>
            {earnedXp}/{totalXp}
          </strong>
        </div>
      </div>

      <div className="daily-progress-track">
        <div
          className="daily-progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* ADD / EDIT FORM */}

      {showForm && (
        <div className="daily-form">

          <div className="daily-form-header">
            <h3>
              {editingId
                ? "Edit Quest"
                : "Create New Quest"}
            </h3>

            <button
              type="button"
              onClick={resetForm}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <label>SUBJECT</label>

          <input
            type="text"
            placeholder="e.g. Operating System"
            value={subject}
            onChange={(event) =>
              setSubject(event.target.value)
            }
          />

          <label>TASK / TOPIC</label>

          <textarea
            placeholder="e.g. Solve 5 PYQs of Unit 1"
            value={task}
            onChange={(event) =>
              setTask(event.target.value)
            }
            rows={3}
          />

          <label>QUEST REWARD (XP)</label>

          <div className="daily-xp-options">
            {[10, 20, 30, 50, 100].map(
              (reward) => (
                <button
                  type="button"
                  key={reward}
                  className={
                    xp === reward
                      ? "active"
                      : ""
                  }
                  onClick={() => setXp(reward)}
                >
                  <Zap size={14} />
                  {reward}
                </button>
              )
            )}
          </div>

          <input
            type="number"
            min={1}
            max={500}
            value={xp}
            onChange={(event) =>
              setXp(
                Math.max(
                  1,
                  Math.min(
                    500,
                    Number(event.target.value) || 1
                  )
                )
              )
            }
          />

          <div className="daily-form-actions">

            <button
              type="button"
              onClick={resetForm}
              className="daily-cancel-btn"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={saveQuest}
              className="daily-save-btn"
            >
              <Save size={17} />

              {editingId
                ? "Update Quest"
                : "Save Quest"}
            </button>
          </div>
        </div>
      )}

      {/* SHARED QUEST LIST */}

      <div className="daily-quest-list">
        {dailyQuests.length === 0 ? (
          <div className="daily-empty">
            <CalendarDays size={38} />

            <h3>No quests planned yet</h3>

            <p>
              Create your own missions
              for this day.
            </p>

            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
            >
              <Plus size={17} />
              Add First Quest
            </button>
          </div>
        ) : (
          dailyQuests.map((quest) => (
            <div
              className={`daily-quest-card ${
                quest.completed
                  ? "completed"
                  : ""
              }`}
              key={quest.id}
            >

              <button
                type="button"
                className="daily-check"
                onClick={() =>
                  toggleQuest(quest.id)
                }
                aria-label={
                  quest.completed
                    ? "Mark incomplete"
                    : "Complete quest"
                }
              >
                {quest.completed ? (
                  <CheckCircle2 size={25} />
                ) : (
                  <Circle size={25} />
                )}
              </button>

              <div className="daily-quest-content">
                <span>{quest.subject}</span>

                <h3>{quest.title}</h3>

                <div className="daily-quest-reward">
                  <Zap size={15} />

                  {quest.completed ? "+" : ""}
                  {quest.xp} XP

                  {quest.completed &&
                    " • Completed"}
                </div>
              </div>

              <div className="daily-quest-actions">

                <button
                  type="button"
                  onClick={() =>
                    editQuest(quest)
                  }
                  aria-label="Edit quest"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    deleteQuest(quest.id)
                  }
                  aria-label="Delete quest"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* VICTORY */}

      {total > 0 && progress === 100 && (
        <div className="daily-victory">
          ★ DAILY MISSION CLEARED!

          <p>
            All quests completed.
          </p>
        </div>
      )}

    </section>
  );
}