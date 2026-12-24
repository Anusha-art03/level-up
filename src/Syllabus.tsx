import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";

type Topic = {
  title: string;
  items: string[];
};

type Module = {
  id: number;
  title: string;
  topics: Topic[];
};

const computationalTheory: Module[] = [
  {
    id: 0,
    title: "Prerequisite",
    topics: [
      {
        title: "Basic Mathematical Fundamentals",
        items: [
          "Sets",
          "Logic",
          "Relations",
          "Functions",
          "Discrete Structures",
        ],
      },
    ],
  },

  {
    id: 1,
    title: "Basic Concepts and Regular Languages",
    topics: [
      {
        title: "Basic Concepts",
        items: [
          "Importance of TCS",
          "Alphabets",
          "Strings",
          "Languages",
        ],
      },
      {
        title: "Regular Languages",
        items: [
          "Regular Operations",
          "Regular Expression",
          "Arden's Theorem",
          "RE Applications",
          "Regular Language",
          "Closure Properties",
          "Decision Properties of RLs",
          "Pumping Lemma for RLs",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "RE in Text Search and Replace",
          "Application of Regular Languages in Compiler Design",
          "Text Processing",
          "Natural Language Processing (NLP)",
        ],
      },
    ],
  },

  {
    id: 2,
    title: "Finite Automata",
    topics: [
      {
        title: "Fundamentals",
        items: [
          "Finite Automata (FA)",
          "Finite State Machine (FSM)",
        ],
      },
      {
        title: "DFA and NFA",
        items: [
          "Deterministic Finite Automata (DFA)",
          "Nondeterministic Finite Automata (NFA)",
          "Definitions",
          "Transition Diagrams",
          "Language Recognizers",
          "Equivalence between NFA with and without ε-transitions",
          "NFA to DFA Conversion",
          "Minimization of DFA",
        ],
      },
      {
        title: "FSM with Output",
        items: [
          "Moore Machines",
          "Mealy Machines",
          "Applications of FA",
          "Limitations of FA",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "State Elimination Method for converting FA to RE",
          "Minimization of DFA using Equivalence Theorem",
          "Conversion of Moore to Mealy Machine",
          "Conversion of Mealy to Moore Machine",
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Regular and Context Free Grammars",
    topics: [
      {
        title: "Grammar Fundamentals",
        items: [
          "Grammars",
          "Chomsky Hierarchy",
        ],
      },
      {
        title: "Regular Grammar (RG)",
        items: [
          "Regular Grammar",
          "Equivalence of Left and Right Linear Grammar",
          "Equivalence of RG and FA",
        ],
      },
      {
        title: "Context Free Grammars (CFG)",
        items: [
          "Definition of CFG",
          "Sentential Forms",
          "Leftmost Derivation",
          "Rightmost Derivation",
          "Parse Tree",
          "Ambiguity",
        ],
      },
      {
        title: "Simplification of CFG",
        items: [
          "Eliminating Unit Productions",
          "Eliminating Useless Productions",
          "Eliminating Useless Symbols",
          "Eliminating ε-Productions",
        ],
      },
      {
        title: "Normal Forms",
        items: [
          "Chomsky Normal Form (CNF)",
          "Greibach Normal Form (GNF)",
        ],
      },
      {
        title: "Context Free Language (CFL)",
        items: [
          "Context Free Language",
          "Application in Parsers",
          "Application in Markup Languages",
          "Pumping Lemma for CFL",
          "Closure Properties",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Left Recursion",
          "Elimination of Left Recursion",
          "Applications of CFGs in XML Parsing",
          "Natural Language Processing (NLP)",
        ],
      },
    ],
  },

  {
    id: 4,
    title: "Pushdown Automata (PDA)",
    topics: [
      {
        title: "Pushdown Automata",
        items: [
          "Definition of PDA",
          "Language of PDA",
          "PDA as Generator",
          "PDA as Decider",
          "PDA as Acceptor of CFG",
          "Deterministic PDA",
          "Nondeterministic PDA",
          "Equivalence of PDA and CFG",
          "Applications of PDA",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Parsing and PDA",
          "Top-Down Parsing",
          "Bottom-Up Parsing",
          "Closure Properties",
          "Deterministic PDA",
        ],
      },
    ],
  },

  {
    id: 5,
    title: "Turing Machine (TM)",
    topics: [
      {
        title: "Turing Machine Fundamentals",
        items: [
          "Definition of Turing Machine",
          "Design of TM as Generator",
          "Design of TM as Decider",
          "Design of TM as Acceptor",
        ],
      },
      {
        title: "Variants of Turing Machine",
        items: [
          "Multitrack Turing Machine",
          "Multitape Turing Machine",
          "Universal Turing Machine",
        ],
      },
      {
        title: "Applications and Limitations",
        items: [
          "Applications of Turing Machines",
          "Power of Turing Machines",
          "Limitations of Turing Machines",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Algorithms using Turing Machine",
          "The Model of Linear Bounded Automata",
        ],
      },
    ],
  },

  {
    id: 6,
    title: "Decidability and Computability",
    topics: [
      {
        title: "Decidability",
        items: [
          "Decidability",
          "Undecidability",
          "Recursive Language",
          "Recursively Enumerable Language",
          "Halting Problem",
          "Rice's Theorem",
          "Post Correspondence Problem",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "NP Completeness of the SAT Problem",
          "A Restricted Satisfiability Problem",
        ],
      },
    ],
  },
];

const databaseManagementSystem: Module[] = [
  {
    id: 0,
    title: "Prerequisite",
    topics: [
      {
        title: "Basic Fundamentals",
        items: [
          "Basic Data Structures",
          "File System Concepts",
          "Sets and Relations",
          "Basic Computer Fundamentals",
        ],
      },
    ],
  },

  {
    id: 1,
    title: "Introduction to Database and Data Modeling",
    topics: [
      {
        title: "Database Fundamentals",
        items: [
          "Introduction to Database",
          "Database Management System",
          "Need of DBMS",
          "Advantages and Limitations of DBMS",
          "File System vs DBMS",
          "Database Applications",
          "Data Abstraction",
          "Data Independence",
          "Database Architecture",
          "Database Users",
          "Database Administrator (DBA)",
        ],
      },
      {
        title: "Data Modeling",
        items: [
          "Data Models",
          "Entity",
          "Entity Set",
          "Attributes and Types",
          "Relationships",
          "Relationship Sets",
          "Degree of Relationship",
          "Mapping Cardinalities",
          "Participation Constraints",
          "Keys",
          "ER Diagram",
          "Weak Entity Set",
          "Extended ER Model",
          "Generalization",
          "Specialization",
          "Aggregation",
          "ER to Relational Mapping",
        ],
      },
    ],
  },

  {
    id: 2,
    title: "Relational Model and Relational Algebra",
    topics: [
      {
        title: "Relational Model",
        items: [
          "Basic Concepts of Relational Model",
          "Relation",
          "Tuple",
          "Attribute",
          "Domain",
          "Degree and Cardinality",
          "Relational Schema",
          "Relational Instance",
          "Types of Keys",
          "Super Key",
          "Candidate Key",
          "Primary Key",
          "Alternate Key",
          "Foreign Key",
          "Composite Key",
          "Integrity Constraints",
          "Domain Constraint",
          "Entity Integrity",
          "Referential Integrity",
        ],
      },
      {
        title: "Relational Algebra",
        items: [
          "Introduction to Relational Algebra",
          "Selection Operation",
          "Projection Operation",
          "Union Operation",
          "Set Difference",
          "Cartesian Product",
          "Rename Operation",
          "Intersection",
          "Join Operations",
          "Theta Join",
          "Equi Join",
          "Natural Join",
          "Outer Join",
          "Division Operation",
          "Relational Algebra Expressions",
        ],
      },
      {
        title: "Relational Calculus",
        items: [
          "Introduction to Relational Calculus",
          "Tuple Relational Calculus",
          "Domain Relational Calculus",
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Structured Query Language (SQL)",
    topics: [
      {
        title: "SQL Fundamentals",
        items: [
          "Introduction to SQL",
          "Features of SQL",
          "SQL Data Types",
          "SQL Commands",
          "Data Definition Language (DDL)",
          "Data Manipulation Language (DML)",
          "Data Control Language (DCL)",
          "Transaction Control Language (TCL)",
        ],
      },
      {
        title: "DDL Commands",
        items: [
          "CREATE",
          "ALTER",
          "DROP",
          "TRUNCATE",
          "RENAME",
          "SQL Constraints",
          "PRIMARY KEY",
          "FOREIGN KEY",
          "UNIQUE",
          "NOT NULL",
          "CHECK",
          "DEFAULT",
        ],
      },
      {
        title: "DML and Queries",
        items: [
          "INSERT",
          "UPDATE",
          "DELETE",
          "SELECT",
          "WHERE Clause",
          "ORDER BY",
          "GROUP BY",
          "HAVING Clause",
          "DISTINCT",
          "Aggregate Functions",
          "COUNT",
          "SUM",
          "AVG",
          "MIN",
          "MAX",
        ],
      },
      {
        title: "Advanced SQL",
        items: [
          "SQL Operators",
          "LIKE",
          "BETWEEN",
          "IN",
          "ANY",
          "ALL",
          "EXISTS",
          "Nested Queries",
          "Subqueries",
          "Correlated Subqueries",
          "SQL Joins",
          "Inner Join",
          "Left Join",
          "Right Join",
          "Full Outer Join",
          "Set Operations",
          "UNION",
          "INTERSECT",
          "EXCEPT",
          "Views",
          "Indexes",
          "Stored Procedures",
          "Functions",
          "Triggers",
          "Cursors",
        ],
      },
    ],
  },

  {
    id: 4,
    title: "Database Normalization",
    topics: [
      {
        title: "Normalization Fundamentals",
        items: [
          "Introduction to Normalization",
          "Need of Normalization",
          "Data Redundancy",
          "Insertion Anomaly",
          "Deletion Anomaly",
          "Update Anomaly",
          "Functional Dependencies",
          "Types of Functional Dependencies",
          "Trivial Functional Dependency",
          "Non-trivial Functional Dependency",
          "Full Functional Dependency",
          "Partial Dependency",
          "Transitive Dependency",
          "Attribute Closure",
          "Armstrong's Axioms",
          "Inference Rules",
          "Minimal Cover",
          "Canonical Cover",
        ],
      },
      {
        title: "Normal Forms",
        items: [
          "First Normal Form (1NF)",
          "Second Normal Form (2NF)",
          "Third Normal Form (3NF)",
          "Boyce-Codd Normal Form (BCNF)",
          "Multivalued Dependency",
          "Fourth Normal Form (4NF)",
          "Join Dependency",
          "Fifth Normal Form (5NF)",
        ],
      },
      {
        title: "Database Decomposition",
        items: [
          "Decomposition",
          "Lossless Join Decomposition",
          "Lossy Decomposition",
          "Dependency Preservation",
          "Normalization Problems",
        ],
      },
    ],
  },

  {
    id: 5,
    title: "Transaction Management and Concurrency Control",
    topics: [
      {
        title: "Transaction Management",
        items: [
          "Introduction to Transaction",
          "Transaction States",
          "ACID Properties",
          "Atomicity",
          "Consistency",
          "Isolation",
          "Durability",
          "Schedules",
          "Serial Schedule",
          "Non-serial Schedule",
          "Serializability",
          "Conflict Serializability",
          "View Serializability",
          "Recoverable Schedule",
          "Cascadeless Schedule",
          "Strict Schedule",
        ],
      },
      {
        title: "Concurrency Control",
        items: [
          "Introduction to Concurrency Control",
          "Lost Update Problem",
          "Dirty Read Problem",
          "Unrepeatable Read",
          "Phantom Read",
          "Lock-based Protocols",
          "Shared Lock",
          "Exclusive Lock",
          "Two Phase Locking (2PL)",
          "Strict Two Phase Locking",
          "Timestamp Ordering Protocol",
          "Validation-based Protocol",
          "Deadlock",
          "Deadlock Prevention",
          "Deadlock Detection",
          "Deadlock Recovery",
        ],
      },
      {
        title: "Database Recovery",
        items: [
          "Database Failure",
          "Types of Failures",
          "Recovery Techniques",
          "Log-based Recovery",
          "Deferred Database Modification",
          "Immediate Database Modification",
          "Checkpoint",
          "Shadow Paging",
          "Database Backup and Recovery",
        ],
      },
    ],
  },

  {
    id: 6,
    title: "Introduction to Modern Databases",
    topics: [
      {
        title: "Modern Database Fundamentals",
        items: [
          "Limitations of Traditional Databases",
          "Distributed Database",
          "Distributed DBMS",
          "Homogeneous Distributed Database",
          "Heterogeneous Distributed Database",
          "Data Fragmentation",
          "Data Replication",
          "Distributed Data Allocation",
        ],
      },
      {
        title: "NoSQL Databases",
        items: [
          "Introduction to NoSQL",
          "Need of NoSQL",
          "SQL vs NoSQL",
          "Characteristics of NoSQL",
          "Types of NoSQL Databases",
          "Key-Value Database",
          "Document Database",
          "Column-family Database",
          "Graph Database",
          "CAP Theorem",
          "BASE Properties",
        ],
      },
      {
        title: "Emerging Database Technologies",
        items: [
          "Cloud Databases",
          "Big Data and Databases",
          "MongoDB Overview",
          "Object-oriented Databases",
        ],
      },
    ],
  },
];

const operatingSystem: Module[] = [
  {
    id: 1,
    title: "Fundamentals of Operating System",
    topics: [
      {
        title: "Introduction to Operating Systems",
        items: [
          "System Boot",
          "Objectives of Operating System",
          "Functions of Operating System",
          "Operating System Structure and Operations",
          "Operating System Services",
          "Multiprogramming",
          "Multitasking",
          "Multithreading",
          "Types of Operating System",
          "Types of System Calls",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "IoT Operating System Architecture",
          "Android Operating System Architecture",
        ],
      },
    ],
  },

  {
    id: 2,
    title: "Process Management",
    topics: [
      {
        title: "Process Fundamentals",
        items: [
          "Basic Concepts of Process",
          "Process State Transition Model",
          "Process Operations",
          "Process Control Block",
          "Context Switching",
        ],
      },
      {
        title: "Threads",
        items: [
          "Introduction to Threads",
          "Types of Threads",
          "Thread Models",
        ],
      },
      {
        title: "Scheduling",
        items: [
          "Basic Concepts of Scheduling",
          "Types of Schedulers",
          "Preemptive Scheduling",
          "Non-preemptive Scheduling",
          "FCFS",
          "SJF",
          "Priority Scheduling",
          "Round Robin",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Real-time Scheduling Algorithms and Applications",
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Process Synchronization and Deadlock Management",
    topics: [
      {
        title: "Synchronization",
        items: [
          "Inter-process Communication",
          "Synchronization",
          "Race Condition",
          "Critical Section Problem",
          "Peterson's Solution",
          "Process Synchronization",
          "Hardware and Semaphores",
          "Producer Consumer Problem",
        ],
      },
      {
        title: "Deadlock Management",
        items: [
          "System Model",
          "Deadlock Characterization",
          "Deadlock Prevention",
          "Deadlock Avoidance",
          "Banker's Algorithm",
          "Deadlock Detection",
          "Deadlock Recovery",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Real-time Case Study for Deadlock Detection and Recovery",
          "Overview of Security Mechanism in OS",
        ],
      },
    ],
  },

  {
    id: 4,
    title: "Memory Management",
    topics: [
      {
        title: "Memory Fundamentals",
        items: [
          "Basic Concepts of Memory Management",
          "Swapping",
          "Memory Allocation Strategy",
          "Paging",
          "Structure of Page Table",
          "Segmentation",
          "TLB",
        ],
      },
      {
        title: "Virtual Memory",
        items: [
          "Basic Concepts of Virtual Memory",
          "Demand Paging",
          "Copy-on-Write",
          "Page Replacement Algorithms",
          "Thrashing",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Memory Management of IoT Operating Systems",
          "Memory Management of Android Operating System",
        ],
      },
    ],
  },

  {
    id: 5,
    title: "File and I/O Management",
    topics: [
      {
        title: "File Management",
        items: [
          "Basic Concepts of File System",
          "File Access Methods",
          "Directory Structure",
          "File-System Implementation",
          "Allocation Methods",
        ],
      },
      {
        title: "I/O and Disk Management",
        items: [
          "Overview of Mass-Storage Structure",
          "I/O Devices",
          "Organization of the I/O Function",
          "Disk Organization",
          "I/O Management",
        ],
      },
      {
        title: "Disk Scheduling",
        items: [
          "FCFS",
          "SSTF",
          "SCAN",
          "C-SCAN",
          "LOOK",
          "C-LOOK",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "File System for Linux and Windows",
          "Features of I/O Facility for Different Operating Systems",
        ],
      },
    ],
  },

  {
    id: 6,
    title: "Special-purpose Operating Systems",
    topics: [
      {
        title: "Operating System Types",
        items: [
          "Open-source Operating System",
          "Proprietary Operating System",
          "Fundamentals of Distributed Operating System",
          "Network Operating System",
          "Cloud Operating System Architecture and Functions",
          "Real-Time Operating System Architecture and Functions",
          "Mobile Operating System Architecture and Functions",
        ],
      },
      {
        title: "Self-learning Topics",
        items: [
          "Case Study on any one Special-purpose Operating System",
        ],
      },
    ],
  },
];

// Other subjects can be added here later.
const syllabusData: Record<string, Module[]> = {
  "Computational Theory": computationalTheory,
  "Database Management System": databaseManagementSystem,
  "Operating System": operatingSystem,
  "Multidisciplinary Minor": [],
  "Open Elective": [],
};

const STORAGE_KEY = "levelup-syllabus-progress";

function getModuleKeys(
  subject: string,
  module: Module
) {
  return module.topics.flatMap((topic, topicIndex) =>
    topic.items.map(
      (_, itemIndex) =>
        `${subject}-${module.id}-${topicIndex}-${itemIndex}`
    )
  );
}
type SyllabusProps = {
  subject: string;
  onBack: () => void;
};
export default function Syllabus({
  subject,
  onBack,
}: SyllabusProps) {
  const [openModules, setOpenModules] = useState<number[]>([]);

  const [completed, setCompleted] = useState<
    Record<string, boolean>
  >(() => {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(completed)
    );
  }, [completed]);

  useEffect(() => {
    setOpenModules([]);
  }, [subject]);

  function toggleTopic(key: string) {
    setCompleted((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  }

  function toggleModule(id: number) {
    setOpenModules((previous) =>
      previous.includes(id)
        ? previous.filter(
            (moduleId) => moduleId !== id
          )
        : [...previous, id]
    );
  }

  function getProgress(keys: string[]) {
    const total = keys.length;

    const done = keys.filter(
      (key) => completed[key]
    ).length;

    const percentage =
      total === 0
        ? 0
        : Math.round((done / total) * 100);

    return {
      total,
      done,
      percentage,
    };
  }

  const modules = syllabusData[subject] ?? [];

  const allKeys = modules.flatMap((module) =>
    getModuleKeys(subject, module)
  );

  const overall = getProgress(allKeys);

  return (
    <section className="syllabus-page">
      {/* BACK BUTTON */}

      <button
        type="button"
        className="syllabus-back-btn"
        onClick={onBack}
      >
        <ArrowLeft size={20} />
        BACK TO SUBJECTS
      </button>

      {/* HEADER */}

      <div className="syllabus-header">
        <span>★ SEMESTER 04 / SYLLABUS</span>

        <h2>{subject}</h2>

        <p>
          Complete every topic. Master every module.
        </p>
      </div>

      {/* OVERALL PROGRESS */}

      <div className="syllabus-overall">
        <div className="syllabus-progress-info">
          <span>SUBJECT MASTERY</span>

          <strong>{overall.percentage}%</strong>
        </div>

        <div className="syllabus-progress-track">
          <div
            className="syllabus-progress-fill"
            style={{
              width: `${overall.percentage}%`,
            }}
          />
        </div>

        <p>
          {overall.done} / {overall.total} topics completed
        </p>
      </div>

      {/* EMPTY SYLLABUS */}

      {modules.length === 0 && (
        <div className="syllabus-empty">
          <BookOpen size={40} />

          <h3>Syllabus Coming Soon</h3>

          <p>
            Modules for this subject will be added later.
          </p>
        </div>
      )}

      {/* MODULES */}

      <div className="syllabus-modules">
        {modules.map((module) => {
          const isOpen = openModules.includes(
            module.id
          );

          const keys = getModuleKeys(
            subject,
            module
          );

          const progress = getProgress(keys);

          const isComplete =
            progress.total > 0 &&
            progress.done === progress.total;

          return (
            <div
              className={`syllabus-module-card ${
                isComplete ? "completed" : ""
              }`}
              key={module.id}
            >
              {/* MODULE HEADER */}

              <button
                type="button"
                className="syllabus-module-header"
                onClick={() =>
                  toggleModule(module.id)
                }
                aria-expanded={isOpen}
              >
                <div className="syllabus-module-number">
                  {isComplete ? (
                    <CheckCircle2 size={25} />
                  ) : (
                    String(module.id).padStart(2, "0")
                  )}
                </div>

                <div className="syllabus-module-title">
                  <span>
                    {module.id === 0
                      ? "PREREQUISITE"
                      : `MODULE ${module.id}`}
                  </span>

                  <h3>{module.title}</h3>

                  <p>
                    {progress.done}/{progress.total}{" "}
                    topics completed
                  </p>
                </div>

                <div className="syllabus-module-percent">
                  {progress.percentage}%
                </div>

                {isOpen ? (
                  <ChevronUp size={22} />
                ) : (
                  <ChevronDown size={22} />
                )}
              </button>

              {/* MODULE PROGRESS BAR */}

              <div className="syllabus-progress-track">
                <div
                  className="syllabus-progress-fill"
                  style={{
                    width: `${progress.percentage}%`,
                  }}
                />
              </div>

              {/* TOPICS AND SUBTOPICS */}

              {isOpen && (
                <div className="syllabus-module-content">
                  {module.topics.map(
                    (topic, topicIndex) => (
                      <div
                        className="syllabus-topic-group"
                        key={`${module.id}-${topicIndex}`}
                      >
                        <h4>{topic.title}</h4>

                        {topic.items.map(
                          (item, itemIndex) => {
                            const key =
                              `${subject}-${module.id}-${topicIndex}-${itemIndex}`;

                            return (
                              <label
                                className={`syllabus-topic ${
                                  completed[key]
                                    ? "completed"
                                    : ""
                                }`}
                                key={key}
                              >
                                <input
                                  type="checkbox"
                                  checked={
                                    !!completed[key]
                                  }
                                  onChange={() =>
                                    toggleTopic(key)
                                  }
                                />

                                <span>{item}</span>
                              </label>
                            );
                          }
                        )}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}