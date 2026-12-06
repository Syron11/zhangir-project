import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Home,
  Compass,
  Library,
  GraduationCap,
  PanelLeftClose,
  Menu,
  ChevronRight,
  Clock,
  Layers,
  Users,
  Globe2,
  MessageCircle,
  Network,
  Palette,
  PenLine,
  FileText,
  Check,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { modules } from "./content";
import {
  emptyModule,
  emptyProgress,
  parseProgress,
  readyToComplete,
  STORAGE_KEY,
} from "./progress";
import type { ModuleProgress, Progress } from "./progress";
import { BrandMark, HeroVisual, ModuleArt } from "./components/Visuals";
import { ModulePage } from "./pages/ModulePage";
import {
  Methodology,
  Glossary,
  References,
  TeacherResources,
} from "./pages/CoursePages";
import { downloadText } from "./utils/download";

const moduleIcons = [
  Network,
  BookOpen,
  Globe2,
  MessageCircle,
  Palette,
  MessageCircle,
  PenLine,
];

const nav = [
  { id: "home", label: "Learning home", icon: Home },
  { id: "methodology", label: "Our methodology", icon: Compass },
  { id: "glossary", label: "Course glossary", icon: Library },
  { id: "teachers", label: "Teacher resources", icon: GraduationCap },
  { id: "references", label: "References", icon: FileText },
];

const initial = loadInitial();

function getRoute() {
  const p = location.hash.replace(/^#\/?/, "");
  return /^(home|methodology|glossary|teachers|references|module\/[1-6])$/.test(
    p,
  )
    ? p
    : "home";
}

function loadCurrentProgress(): Progress {
  const saved = parseProgress(localStorage.getItem(STORAGE_KEY));
  for (const m of modules) {
    const p = saved.modules[m.id];
    if (
      p?.complete &&
      !readyToComplete(
        p,
        m.quiz.map((q) => q.answer),
        m.activities.length,
      )
    )
      p.complete = false;
  }
  return saved;
}

function loadInitial() {
  try {
    return {
      progress: loadCurrentProgress(),
      warning: "",
    };
  } catch {
    return {
      progress: emptyProgress(),
      warning:
        "Saved progress could not be read. Your work will remain available in this session; export a copy before leaving.",
    };
  }
}

function App() {
  const [route, setRoute] = useState(getRoute);
  const [mobile, setMobile] = useState(false);
  const [progress, setProgress] = useState<Progress>(initial.progress);
  const [warning, setWarning] = useState(initial.warning);
  const firstSave = useRef(true);
  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute());
      setMobile(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    if (firstSave.current) {
      firstSave.current = false;
      if (initial.warning) return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      setWarning("");
    } catch {
      setWarning(
        "This browser cannot save your work. Keep this tab open and export your learning journal before leaving.",
      );
    }
  }, [progress]);
  const update = (id: number, fn: (p: ModuleProgress) => ModuleProgress) =>
    setProgress((old) => {
      const next = fn(old.modules[id] || emptyModule());
      if (
        next.complete &&
        !readyToComplete(
          next,
          modules[id - 1].quiz.map((q) => q.answer),
          modules[id - 1].activities.length,
        )
      )
        next.complete = false;
      return { ...old, modules: { ...old.modules, [id]: next } };
    });
  const count = modules.filter(
    (m) =>
      progress.modules[m.id]?.complete &&
      readyToComplete(
        progress.modules[m.id],
        m.quiz.map((q) => q.answer),
        m.activities.length,
      ),
  ).length;
  const percent = Math.round((count / 6) * 100);
  const current = route.startsWith("module/")
    ? modules[Number(route.split("/")[1]) - 1]
    : null;
  const title = current
    ? `Module ${current.id}`
    : nav.find((n) => n.id === route)?.label || "Learning home";
  const exportJournal = () => {
    const body = modules
      .map((m) => {
        const p = progress.modules[m.id] || emptyModule();
        return `MODULE ${m.id}: ${m.title}\nStatus: ${p.complete ? "Self-marked complete" : "In progress"}\n\n${Object.entries(
          p.answers,
        )
          .map(([k, v]) => `${k}\n${v}`)
          .join(
            "\n\n",
          )}\n\nObjective questions: ${m.quiz.map((q, i) => `${i + 1}. ${p.quiz[i] === undefined ? "Not answered" : p.quiz[i] === q.answer ? "Correct" : "Review needed"}`).join("; ")}`;
      })
      .join("\n\n--------------------\n\n");
    downloadText(
      "BEYOND_WORDS_LEARNING_JOURNAL.txt",
      `Beyond Words — Learning journal\nExported ${new Date().toISOString()}\nOpen writing is self/teacher-reviewed, not automatically graded.\n\n${body}`,
    );
  };
  return (
    <div className="app-shell">
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>("#main")?.focus();
        }}
      >
        Skip to content
      </a>
      {mobile && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        />
      )}
      <aside
        className={`sidebar ${mobile ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        <a className="brand" href="#/home">
          <BrandMark />
          <span>
            Beyond Words<small>LANGUAGE. CULTURE. CONNECTION.</small>
          </span>
        </a>
        <button
          className="mobile-close icon-button"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        >
          <X />
        </button>
        <div className="sidebar-label">YOUR LEARNING SPACE</div>
        <nav>
          {nav.slice(0, 2).map((n) => (
            <a
              key={n.id}
              href={`#/${n.id}`}
              className={`nav-item ${route === n.id ? "active" : ""}`}
              aria-current={route === n.id ? "page" : undefined}
            >
              <n.icon size={19} />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-label module-label">
          EXPLORE THE MODULES<span>06</span>
        </div>
        <nav className="module-nav">
          {modules.map((m) => (
            <a
              key={m.id}
              href={`#/module/${m.id}`}
              className={`nav-item ${current?.id === m.id ? "active" : ""}`}
              aria-current={current?.id === m.id ? "page" : undefined}
            >
              <span
                className={`nav-num ${progress.modules[m.id]?.complete ? "done" : ""}`}
              >
                {progress.modules[m.id]?.complete ? (
                  <Check size={13} />
                ) : (
                  String(m.id).padStart(2, "0")
                )}
              </span>
              <span>{m.short}</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-label">THE RESOURCE LIBRARY</div>
        <nav>
          {nav.slice(2).map((n) => (
            <a
              key={n.id}
              className={`nav-item ${route === n.id ? "active" : ""}`}
              href={`#/${n.id}`}
              aria-current={route === n.id ? "page" : undefined}
            >
              <n.icon size={19} />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="teacher-switch">
            <GraduationCap size={19} />
            <span>Teacher mode</span>
            <button
              role="switch"
              aria-checked={progress.teacher}
              aria-label="Teacher mode"
              className={`switch ${progress.teacher ? "on" : ""}`}
              onClick={() =>
                setProgress((p) => ({ ...p, teacher: !p.teacher }))
              }
            >
              <span />
            </button>
          </div>
          <p>
            Made for curious minds.
            <br />
            Built for meaningful lessons.
          </p>
          <span className="sidebar-foot">
            A LINGUOCULTURAL LEARNING PROJECT
          </span>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-button hamburger"
              aria-label="Open navigation"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
            >
              <Menu size={21} />
            </button>
            <span className="desktop-icon">
              <PanelLeftClose size={18} />
            </span>
            <span className="breadcrumb-root">Your learning space</span>
            <ChevronRight size={13} />
            <span>{title}</span>
          </div>
          <div className="topbar-right">
            <span className="level-pill">
              B1–B2 <span>ENGLISH</span>
            </span>
            <span
              className="learner-avatar"
              aria-label={
                progress.teacher
                  ? "Teacher mode enabled"
                  : "Student learning mode"
              }
            >
              {progress.teacher ? (
                <GraduationCap size={18} />
              ) : (
                <BookOpen size={17} />
              )}
            </span>
          </div>
        </header>
        {warning && (
          <div className="storage-warning" role="alert">
            <Info size={18} />
            {warning}
            <button onClick={exportJournal}>Export journal</button>
          </div>
        )}
        <main id="main" tabIndex={-1}>
          {route === "home" && (
            <>
              <div className="welcome-line">
                <span>EXPLORE. INTERPRET. CONNECT.</span>
                <span>YOUR JOURNEY BEGINS WITH CURIOSITY</span>
              </div>
              <section className="hero">
                <div className="hero-copy">
                  <span className="eyebrow light">
                    <span />
                    EXPLORING CULTURE THROUGH ENGLISH
                  </span>
                  <h1>
                    There’s a world
                    <br />
                    between the <em>words.</em>
                  </h1>
                  <p>
                    Go beyond what language says.
                    <br className="desktop-break" /> Discover what it means —
                    and why it matters.
                  </p>
                  <div className="hero-actions">
                    <a
                      className="button cream"
                      href={`#/module/${modules.find((m) => !progress.modules[m.id]?.complete)?.id || 1}`}
                    >
                      <BookOpen size={17} />
                      {count ? "Continue learning" : "Start learning"}
                    </a>
                    <a className="hero-text-link" href="#/methodology">
                      Discover our approach
                    </a>
                  </div>
                  <div className="hero-meta">
                    <span>
                      <GraduationCap size={16} />
                      University learners · 18–22
                    </span>
                    <span>
                      <Globe2 size={16} />
                      Kazakhstan & beyond
                    </span>
                  </div>
                </div>
                <HeroVisual />
              </section>
              <section className="overview-bar" aria-label="Course overview">
                <div>
                  <Layers />
                  <span>
                    <strong>6 connected modules</strong>
                    <small>One cultural learning journey</small>
                  </span>
                </div>
                <div>
                  <PenLine />
                  <span>
                    <strong>
                      {modules.reduce(
                        (total, m) => total + m.activities.length,
                        0,
                      )}{" "}
                      original activities
                    </strong>
                    <small>Think, create and communicate</small>
                  </span>
                </div>
                <div>
                  <Users />
                  <span>
                    <strong>Learn your way</strong>
                    <small>Individually, in pairs or together</small>
                  </span>
                </div>
              </section>
              <section className="learning-path">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">YOUR LEARNING PATH</span>
                    <h2>Six lenses. A deeper understanding.</h2>
                    <p>
                      Explore how culture lives in concepts, names, colours and
                      everyday communication.
                    </p>
                  </div>
                  <a className="subtle-link" href="#/glossary">
                    <Library size={16} />
                    Open glossary
                  </a>
                </div>
                <div className="module-grid">
                  {modules.map((m) => {
                    const Icon = moduleIcons[m.id - 1];
                    const done = !!progress.modules[m.id]?.complete;
                    const started =
                      Object.keys(progress.modules[m.id]?.answers || {})
                        .length > 0 ||
                      Object.keys(progress.modules[m.id]?.quiz || {}).length >
                        0;
                    return (
                      <a
                        className={`module-card theme-${m.color}`}
                        href={`#/module/${m.id}`}
                        key={m.id}
                      >
                        <div className="module-cover">
                          <span className="cover-number">
                            MODULE {String(m.id).padStart(2, "0")}
                          </span>
                          <ModuleArt id={m.id} />
                          <Icon className="cover-icon" size={19} />
                        </div>
                        <div className="module-card-body">
                          <span className="card-category">{m.short}</span>
                          <h3>{m.topic}</h3>
                          <p>{m.description}</p>
                          <div className="card-footer">
                            <span>
                              <Clock size={13} />
                              {m.duration} min
                              <span className="small-divider" />
                              {m.activities.length} activities
                            </span>
                            <span
                              className={`card-status ${done ? "is-done" : ""}`}
                            >
                              {done ? (
                                <>
                                  <CheckCircle2 size={14} />
                                  Complete
                                </>
                              ) : started ? (
                                "In progress"
                              ) : (
                                "Explore module"
                              )}
                              {!done && <ChevronRight size={14} />}
                            </span>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
              <section className="home-objectives">
                <div>
                  <span className="eyebrow">WHAT YOU’LL LEARN</span>
                  <h2>
                    Notice more.
                    <br />
                    Understand better.
                  </h2>
                </div>
                <ul>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>
                      Decode cultural meaning using language and context.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>
                      Compare English, Kazakh and Russian perspectives with
                      care.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <span>
                      Apply your understanding in spoken and written
                      communication.
                    </span>
                  </li>
                </ul>
              </section>
              <div className="home-bottom">
                <section className="approach-card">
                  <div className="mini-icon">
                    <Compass size={23} />
                  </div>
                  <span className="eyebrow">THE LINGUOCULTURAL APPROACH</span>
                  <h2>
                    Language carries culture.
                    <br />
                    You bring the curiosity.
                  </h2>
                  <p>
                    A phrase can hold a history. A colour can carry an
                    invitation. Learn to notice the context, question your
                    assumptions and connect different perspectives.
                  </p>
                  <a href="#/methodology" className="subtle-link">
                    Explore the methodology
                    <ChevronRight size={16} />
                  </a>
                </section>
                <section className="progress-card">
                  <div className="progress-head">
                    <span className="eyebrow">YOUR PROGRESS</span>
                    <BookOpen size={18} />
                  </div>
                  <div
                    className="progress-ring"
                    style={{
                      background: `conic-gradient(var(--teal) ${percent}%, #e4e8e3 ${percent}%)`,
                    }}
                    role="img"
                    aria-label={`${count} of 6 modules complete`}
                  >
                    <div>
                      <strong>
                        {percent}
                        <small>%</small>
                      </strong>
                      <span>completed</span>
                    </div>
                  </div>
                  <h3>
                    {count === 6
                      ? "A journey worth reflecting on."
                      : count
                        ? "Keep the connections growing."
                        : "Every perspective starts somewhere."}
                  </h3>
                  <p>{count} of 6 modules completed</p>
                  <small>Progress and responses stay in this browser.</small>
                </section>
              </div>
            </>
          )}
          {current && (
            <ModulePage
              key={current.id}
              module={current}
              p={progress.modules[current.id] || emptyModule()}
              update={(fn) => update(current.id, fn)}
              teacher={progress.teacher}
            />
          )}
          {route === "methodology" && <Methodology />}
          {route === "glossary" && <Glossary />}
          {route === "references" && <References />}
          {route === "teachers" && (
            <TeacherResources
              exportJournal={exportJournal}
              progress={progress}
            />
          )}
        </main>
        <footer className="site-footer">
          <span>
            <strong>Beyond Words</strong> Exploring Culture Through English
          </span>
          <span>Observe. Interpret. Compare. Reflect.</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
