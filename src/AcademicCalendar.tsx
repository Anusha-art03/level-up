import { useEffect, useRef, useState, type PointerEvent } from "react";

import {
 
  Plus,
  Trash2,
  Check,
  X,
  Pencil,
  CalendarDays,
  Clock,
} from "lucide-react";

import "./AcademicCalendar.css";

/* =========================
   TYPES
========================= */

type Repeat = "none" | "daily" | "weekly" | "monthly";
type View = "month" | "week" | "day";

type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  subject: string;
  kind: string;
  repeat: Repeat;
};

type Draft = Omit<EventItem, "id">;

type CalendarStore = {
  events: EventItem[];
  done: string[];
};

type PointerStart = {
  x: number;
  y: number;
};

/* =========================
   CONSTANTS
========================= */

const STORAGE_KEY = "levelup-academic-calendar-v1";

const subjects = [
  "General",
  "Computational Theory",
  "DBMS",
  "Operating System",
  "MDC",
  "Open Elective",
  "DBMS Lab",
  "OS Lab",
  "Mini Project",
  "Business Model Development",
  "Design Thinking",
];

const kinds = [
  "Study",
  "Exam",
  "Deadline",
  "Lab",
  "Milestone",
  "Personal",
];

const weekdays = [
  "SUN",
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
];

const views: View[] = ["month", "week", "day"];

/* =========================
   DATE HELPERS
========================= */

const pad = (number: number): string =>
  String(number).padStart(2, "0");

const dateKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(
    date.getMonth() + 1
  )}-${pad(date.getDate())}`;

const parseDate = (value: string): Date => {
  const [year, month, day] = value
    .split("-")
    .map(Number);

  return new Date(year, month - 1, day);
};

const shiftDay = (
  date: Date,
  amount: number
): Date => {
  const result = new Date(date);

  result.setDate(result.getDate() + amount);

  return result;
};

const shiftMonth = (
  date: Date,
  amount: number
): Date =>
  new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    1
  );

const occurrenceId = (
  event: EventItem,
  date: Date
): string => `${event.id}@${dateKey(date)}`;

const eventClass = (kind: string): string =>
  `ac-event-${kind.toLowerCase()}`;

const formatDate = (date: Date): string =>
  date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/* =========================
   DEFAULT EVENTS
========================= */

function makeEvent(
  id: string,
  title: string,
  date: string,
  kind = "Exam"
): EventItem {
  return {
    id,
    title,
    date,
    time: "",
    subject: "General",
    kind,
    repeat: "none",
  };
}

const defaultData: CalendarStore = {
  events: [
    makeEvent(
      "sem4-start",
      "Semester 4 Begins",
      "2027-01-04",
      "Milestone"
    ),

    makeEvent("ia1-1", "IA I", "2027-02-10"),
    makeEvent("ia1-2", "IA I", "2027-02-11"),
    makeEvent("ia1-3", "IA I", "2027-02-12"),

    makeEvent("ia2-1", "IA II", "2027-03-11"),
    makeEvent("ia2-2", "IA II", "2027-03-12"),
    makeEvent("ia2-3", "IA II", "2027-03-13"),
    makeEvent("ia2-4", "IA II", "2027-03-14"),
    makeEvent("ia2-5", "IA II", "2027-03-15"),

    makeEvent(
      "hod-1",
      "HOD Submission",
      "2027-03-16",
      "Deadline"
    ),

    makeEvent(
      "hod-2",
      "HOD Submission",
      "2027-03-17",
      "Deadline"
    ),

    makeEvent(
      "hod-3",
      "HOD Submission",
      "2027-03-18",
      "Deadline"
    ),
  ],

  done: [],
};

/* =========================
   LOCAL STORAGE
========================= */

function loadCalendar(): CalendarStore {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved) as CalendarStore;

      if (
        Array.isArray(parsed.events) &&
        Array.isArray(parsed.done)
      ) {
        return parsed;
      }
    }
  } catch {
    // Fall back to default calendar.
  }

  return defaultData;
}

function emptyEvent(date: string): Draft {
  return {
    title: "",
    date,
    time: "",
    subject: "General",
    kind: "Study",
    repeat: "none",
  };
}

/* =========================
   REPEAT LOGIC
========================= */

function occursOn(
  event: EventItem,
  date: Date
): boolean {
  const start = parseDate(event.date);

  const difference = Math.round(
    (
      Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      ) -
      Date.UTC(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
      )
    ) / 86400000
  );

  if (difference < 0) return false;

  if (event.repeat === "daily") {
    return true;
  }

  if (event.repeat === "weekly") {
    return difference % 7 === 0;
  }

  if (event.repeat === "monthly") {
    return date.getDate() === start.getDate();
  }

  return difference === 0;
}

/* =========================
   MAIN COMPONENT
========================= */

export default function AcademicCalendar() {
  const [store, setStore] =
    useState<CalendarStore>(loadCalendar);

  const [cursor, setCursor] =
    useState<Date>(() => new Date());

  const [selected, setSelected] =
    useState<Date>(() => new Date());

  const [view, setView] =
    useState<View>("month");

  const [filter, setFilter] =
    useState<string>("All");

  const [search, setSearch] =
    useState<string>("");

  const [draft, setDraft] =
    useState<Draft | null>(null);

  const [editing, setEditing] =
    useState<string | null>(null);

  const [direction, setDirection] =
    useState<number>(1);

  const [animationKey, setAnimationKey] =
    useState<number>(0);

  const [dragging, setDragging] =
    useState<boolean>(false);

  const pointerStart =
    useRef<PointerStart | null>(null);

  /* =========================
     AUTO SAVE
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(store)
    );
  }, [store]);

  /* =========================
     CALENDAR DAYS
  ========================= */

  const monthStart = shiftMonth(cursor, 0);

  const gridStart = shiftDay(
    monthStart,
    -monthStart.getDay()
  );

  const daysInMonth = new Date(
    cursor.getFullYear(),
    cursor.getMonth() + 1,
    0
  ).getDate();

  const cellCount =
    Math.ceil(
      (monthStart.getDay() + daysInMonth) / 7
    ) * 7;

  const calendarDays =
    view === "month"
      ? Array.from(
          { length: cellCount },
          (_, index) =>
            shiftDay(gridStart, index)
        )
      : view === "week"
      ? Array.from(
          { length: 7 },
          (_, index) =>
            shiftDay(
              shiftDay(cursor, -cursor.getDay()),
              index
            )
        )
      : [cursor];

  /* =========================
     FILTERS
  ========================= */

  const filteredEvents = store.events.filter(
    (event) => {
      const query = search.toLowerCase();

      const matchesFilter =
        filter === "All" ||
        event.kind === filter ||
        event.subject === filter;

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.subject.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    }
  );

  const selectedEvents = filteredEvents
    .filter((event) => occursOn(event, selected))
    .sort((a, b) => a.time.localeCompare(b.time));

  const upcomingEvents = store.events
    .filter(
      (event) =>
        event.repeat === "none" &&
        event.date >= dateKey(new Date()) &&
        !store.done.includes(
          `${event.id}@${event.date}`
        )
    )
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  /* =========================
     NAVIGATION
  ========================= */

  function animateNavigate(amount: number): void {
    setDirection(amount);

    setAnimationKey(
      (previous) => previous + 1
    );

    const next =
      view === "month"
        ? shiftMonth(cursor, amount)
        : shiftDay(
            cursor,
            amount * (view === "week" ? 7 : 1)
          );

    setCursor(next);
    setSelected(next);
  }

  function goToday(): void {
    const today = new Date();

    setCursor(today);
    setSelected(today);

    setAnimationKey(
      (previous) => previous + 1
    );
  }

  /* =========================
     SWIPE CONTROLS
  ========================= */

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ): void {
    if (event.button !== 0) return;

    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    setDragging(true);
  }

  function handlePointerUp(
    event: PointerEvent<HTMLDivElement>
  ): void {
    const start = pointerStart.current;

    if (start) {
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;

      if (
        Math.abs(dx) >= 50 &&
        Math.abs(dx) > Math.abs(dy)
      ) {
        animateNavigate(dx > 0 ? 1 : -1);
      }
    }

    pointerStart.current = null;
    setDragging(false);
  }

  function cancelSwipe(): void {
    pointerStart.current = null;
    setDragging(false);
  }

  /* =========================
     EVENT FUNCTIONS
  ========================= */

  function openNewEvent(
    date: string = dateKey(selected)
  ): void {
    setEditing(null);
    setDraft(emptyEvent(date));
  }

  function editEvent(event: EventItem): void {
    const { id, ...remaining } = event;

    setEditing(id);
    setDraft(remaining);
  }

  function closeModal(): void {
    setDraft(null);
    setEditing(null);
  }

  function updateDraft<K extends keyof Draft>(
    field: K,
    value: Draft[K]
  ): void {
    setDraft((previous) =>
      previous
        ? {
            ...previous,
            [field]: value,
          }
        : null
    );
  }

  function saveEvent(): void {
    if (!draft || !draft.title.trim() || !draft.date) {
      return;
    }

    const id =
      editing ??
      `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}`;

    const savedEvent: EventItem = {
      ...draft,
      title: draft.title.trim(),
      id,
    };

    setStore((previous) => ({
      ...previous,

      events: editing
        ? previous.events.map((event) =>
            event.id === editing
              ? savedEvent
              : event
          )
        : [...previous.events, savedEvent],
    }));

    const savedDate = parseDate(draft.date);

    setCursor(savedDate);
    setSelected(savedDate);

    closeModal();
  }

  function deleteEvent(
    id: string | null
  ): void {
    if (!id) return;

    setStore((previous) => ({
      events: previous.events.filter(
        (event) => event.id !== id
      ),

      done: previous.done.filter(
        (item) => !item.startsWith(`${id}@`)
      ),
    }));

    closeModal();
  }

  function toggleComplete(
    event: EventItem
  ): void {
    const id = occurrenceId(event, selected);

    setStore((previous) => ({
      ...previous,

      done: previous.done.includes(id)
        ? previous.done.filter(
            (item) => item !== id
          )
        : [...previous.done, id],
    }));
  }

  function isCompleted(
    event: EventItem,
    date: Date
  ): boolean {
    return store.done.includes(
      occurrenceId(event, date)
    );
  }

  /* =========================
     MONTH NAME
  ========================= */

  const monthName = cursor
    .toLocaleDateString("en-IN", {
      month: "short",
    })
    .replace(".", "")
    .toUpperCase();

  /* =========================
     UI
  ========================= */

  return (
    <section className="ac-calendar">

      {/* HEADER */}

      <header className="ac-header">
        <div>
          <p className="ac-eyebrow">
            WORLD 01 / THE COMEBACK MEADOW
          </p>

          <h1>
            <CalendarDays size={30} />
            Academic Calendar
          </h1>

          <p className="ac-subtitle">
            Plan your comeback, one day at a time.
          </p>
        </div>

        <button
          type="button"
          className="ac-primary-btn"
          onClick={() => openNewEvent()}
        >
          <Plus size={19} />
          Add Event
        </button>
      </header>

      {/* STATS */}

      <div className="ac-stats">
        <div>
          <span>PLANNED EVENTS</span>
          <strong>{store.events.length}</strong>
        </div>

        <div>
          <span>COMPLETED</span>
          <strong>{store.done.length}</strong>
        </div>

        <div>
          <span>UPCOMING</span>
          <strong>{upcomingEvents.length}</strong>
        </div>
      </div>

      {/* TOOLBAR */}

      <div className="ac-toolbar">

        {/* MONTH NAVIGATION */}

        <div
          className="ac-navigation"
          style={{
            display: "grid",
            gridTemplateColumns:
              "auto minmax(0, 1fr) auto",
            alignItems: "stretch",
            gap: "10px",
          }}
        >

          
          {/* SWIPEABLE MONTH */}

          <div
            className={[
              "ac-month-hero",
              "ac-month-swipe",
              dragging ? "is-dragging" : "",
            ].join(" ")}

            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={cancelSwipe}
            onLostPointerCapture={cancelSwipe}

            style={{
              touchAction: "pan-y",
              cursor: dragging
                ? "grabbing"
                : "grab",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
          >
            <span className="ac-month-star ac-month-star-left">
              ✦
            </span>

            <div
              key={animationKey}
              className={[
                "ac-month-title",
                direction === 1
                  ? "ac-slide-next"
                  : "ac-slide-prev",
              ].join(" ")}
            >
              <h2>{monthName}</h2>

              <span className="ac-month-year">
                {cursor.getFullYear()}
              </span>
            </div>

            <span className="ac-month-star ac-month-star-right">
              ✦
            </span>
          </div>


          {/* TODAY */}

          <button
            type="button"
            className="ac-today-btn"
            onClick={goToday}
            style={{
              gridColumn: "1 / -1",
              justifySelf: "center",
            }}
          >
            Today
          </button>
        </div>

        {/* SEMESTER MISSION CARD */}
<div className="ac-mission-card">
  <span className="ac-mission-label">
    WORLD 01 — SEMESTER 04
  </span>

  <h3>THE COMEBACK MEADOW</h3>

  <div className="ac-mission-divider" />

  <span className="ac-next-label">
    NEXT MISSION
  </span>

  <strong className="ac-next-event">
    {upcomingEvents.length > 0
      ? upcomingEvents[0].title
      : "NO UPCOMING EVENTS"}
  </strong>

  <div className="ac-mission-footer">
    <span>ACADEMIC ADVENTURE</span>
    <span>{upcomingEvents.length} MISSIONS LEFT</span>
  </div>
</div>

        {/* VIEW SWITCH */}

        <div className="ac-view-switch">
          {views.map((item) => (
            <button
              type="button"
              key={item}
              className={
                view === item ? "active" : ""
              }
              onClick={() => setView(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* FILTERS */}

      <div className="ac-filters">
        <input
          type="search"
          placeholder="Search events or subjects..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value)
          }
        >
          <option value="All">
            All Events
          </option>

          <optgroup label="Event Type">
            {kinds.map((kind) => (
              <option key={kind}>
                {kind}
              </option>
            ))}
          </optgroup>

          <optgroup label="Subject">
            {subjects.map((subject) => (
              <option key={subject}>
                {subject}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {/* CALENDAR + SIDEBAR */}

      <div className="ac-layout">

        {/* CALENDAR BOARD */}

        <div className="ac-calendar-board">
          <div
            className="ac-grid"
            style={{
              gridTemplateColumns:
                view === "day"
                  ? "1fr"
                  : "repeat(7, minmax(0, 1fr))",
            }}
          >
            {view !== "day" &&
              weekdays.map((day) => (
                <div
                  className="ac-weekday"
                  key={day}
                >
                  {day}
                </div>
              ))}

            {calendarDays.map((day) => {
              const key = dateKey(day);

              const events =
                filteredEvents.filter(
                  (event) =>
                    occursOn(event, day)
                );

              const isSelected =
                dateKey(selected) === key;

              const isToday =
                dateKey(new Date()) === key;

              const isOutside =
                view === "month" &&
                day.getMonth() !==
                  cursor.getMonth();

              return (
                <button
                  type="button"
                  key={key}
                  className={[
                    "ac-day",
                    isSelected
                      ? "selected"
                      : "",
                    isOutside
                      ? "muted"
                      : "",
                  ].join(" ")}
                  onClick={() => {
                    setSelected(day);

                    if (isOutside) {
                      setCursor(day);
                    }
                  }}
                >
                  <span
                    className={
                      isToday
                        ? "ac-day-number today"
                        : "ac-day-number"
                    }
                  >
                    {day.getDate()}
                  </span>

                  <span className="ac-day-events">
                    {events
                      .slice(
                        0,
                        view === "day" ? 30 : 3
                      )
                      .map((event) => (
                        <small
                          key={event.id}
                          className={[
                            eventClass(event.kind),
                            isCompleted(event, day)
                              ? "done"
                              : "",
                          ].join(" ")}
                        >
                          {event.title}
                        </small>
                      ))}

                    {events.length > 3 &&
                      view !== "day" && (
                        <small className="ac-more">
                          +{events.length - 3} more
                        </small>
                      )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED DAY */}

        <aside className="ac-side">
          <div className="ac-side-header">
            <div>
              <span>SELECTED DAY</span>

              <h3>{formatDate(selected)}</h3>
            </div>

            <button
              type="button"
              aria-label="Add event"
              onClick={() =>
                openNewEvent(dateKey(selected))
              }
            >
              <Plus size={20} />
            </button>
          </div>

          {selectedEvents.length === 0 ? (
            <div className="ac-empty">
              <CalendarDays size={30} />

              <p>No events planned.</p>

              <span>Make this day count!</span>
            </div>
          ) : (
            <div className="ac-event-list">
              {selectedEvents.map((event) => {
                const completed =
                  isCompleted(event, selected);

                return (
                  <article
                    className="ac-event-card"
                    key={event.id}
                  >
                    <button
                      type="button"
                      className={
                        completed
                          ? "ac-check completed"
                          : "ac-check"
                      }
                      aria-label={
                        completed
                          ? "Mark incomplete"
                          : "Mark complete"
                      }
                      onClick={() =>
                        toggleComplete(event)
                      }
                    >
                      {completed && (
                        <Check size={16} />
                      )}
                    </button>

                    <div className="ac-event-info">
                      <strong
                        className={
                          completed ? "done" : ""
                        }
                      >
                        {event.title}
                      </strong>

                      <span>{event.subject}</span>

                      <div className="ac-event-meta">
                        <small
                          className={eventClass(
                            event.kind
                          )}
                        >
                          {event.kind}
                        </small>

                        {event.time && (
                          <small>
                            <Clock size={12} />
                            {event.time}
                          </small>
                        )}

                        {event.repeat !== "none" && (
                          <small>
                            {event.repeat}
                          </small>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="ac-edit-btn"
                      aria-label="Edit event"
                      onClick={() =>
                        editEvent(event)
                      }
                    >
                      <Pencil size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {/* UPCOMING */}

          <div className="ac-upcoming">
            <h3>
              Upcoming Deadlines & Events
            </h3>

            {upcomingEvents.length === 0 && (
              <p>Nothing upcoming.</p>
            )}

            {upcomingEvents.map((event) => (
              <button
                type="button"
                className="ac-upcoming-item"
                key={event.id}
                onClick={() => {
                  const date = parseDate(
                    event.date
                  );

                  setCursor(date);
                  setSelected(date);
                }}
              >
                <span>
                  <strong>
                    {event.title}
                  </strong>

                  <small>
                    {event.subject}
                  </small>
                </span>

                <small>
                  {parseDate(
                    event.date
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </small>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {/* ADD / EDIT MODAL */}

      {draft && (
        <div
          className="ac-overlay"
          onClick={closeModal}
        >
          <div
            className="ac-modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="ac-modal-header">
              <div>
                <p>PLAN YOUR NEXT MOVE</p>

                <h2>
                  {editing
                    ? "Edit Event"
                    : "New Event"}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={closeModal}
              >
                <X size={23} />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveEvent();
              }}
            >

              {/* TITLE */}

              <label>
                Event Title

                <input
                  autoFocus
                  required
                  placeholder="e.g. DBMS Unit 1 Revision"
                  value={draft.title}
                  onChange={(event) =>
                    updateDraft(
                      "title",
                      event.target.value
                    )
                  }
                />
              </label>

              {/* DATE AND TIME */}

              <div className="ac-form-row">
                <label>
                  Date

                  <input
                    type="date"
                    required
                    value={draft.date}
                    onChange={(event) =>
                      updateDraft(
                        "date",
                        event.target.value
                      )
                    }
                  />
                </label>

                <label>
                  Time

                  <input
                    type="time"
                    value={draft.time}
                    onChange={(event) =>
                      updateDraft(
                        "time",
                        event.target.value
                      )
                    }
                  />
                </label>
              </div>

              {/* SUBJECT AND TYPE */}

              <div className="ac-form-row">
                <label>
                  Subject

                  <select
                    value={draft.subject}
                    onChange={(event) =>
                      updateDraft(
                        "subject",
                        event.target.value
                      )
                    }
                  >
                    {subjects.map((subject) => (
                      <option key={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Event Type

                  <select
                    value={draft.kind}
                    onChange={(event) =>
                      updateDraft(
                        "kind",
                        event.target.value
                      )
                    }
                  >
                    {kinds.map((kind) => (
                      <option key={kind}>
                        {kind}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* REPEAT */}

              <label>
                Repeat

                <select
                  value={draft.repeat}
                  onChange={(event) =>
                    updateDraft(
                      "repeat",
                      event.target.value as Repeat
                    )
                  }
                >
                  <option value="none">
                    Does not repeat
                  </option>

                  <option value="daily">
                    Every day
                  </option>

                  <option value="weekly">
                    Every week
                  </option>

                  <option value="monthly">
                    Every month
                  </option>
                </select>
              </label>

              {/* MODAL ACTIONS */}

              <div className="ac-modal-actions">
                {editing && (
                  <button
                    type="button"
                    className="ac-delete-btn"
                    onClick={() =>
                      deleteEvent(editing)
                    }
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                )}

                <button
                  type="button"
                  className="ac-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ac-primary-btn"
                >
                  <Check size={18} />

                  {editing
                    ? "Save Changes"
                    : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}