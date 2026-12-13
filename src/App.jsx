
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "wordvault-words";

function loadWords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function App() {
  const [words, setWords] = useState(loadWords);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    word: "",
    meaning: "",
    example: "",
    language: "English",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  }, [words]);

  const filteredWords = useMemo(() => {
    return words.filter((item) => {
      const matchesSearch =
        item.word.toLowerCase().includes(search.toLowerCase()) ||
        item.meaning.toLowerCase().includes(search.toLowerCase());

      const matchesLanguage =
        language === "All" || item.language === language;

      const matchesStatus =
        filter === "All" ||
        (filter === "Learned" && item.learned) ||
        (filter === "Learning" && !item.learned);

      return matchesSearch && matchesLanguage && matchesStatus;
    });
  }, [words, search, language, filter]);

  const learnedCount = words.filter((word) => word.learned).length;
  const isFormValid =
    form.word.trim().length > 0 &&
    form.meaning.trim().length > 0;
  function handleExampleChange(event) {
    const value = event.target.value;

    if (/["“”]/.test(value)) {
      alert("Please don't type quotation marks. WordVault adds them automatically!");
    }

    setForm((prev) => ({
      ...prev,
      example: value.replace(/["“”]/g, ""),
    }));
  }
  function handleSubmit(event) {
    event.preventDefault();

    if (!form.word.trim() || !form.meaning.trim()) return;

    if (editingId) {
      const wordStillExists = words.some((word) => word.id === editingId);
      if (!wordStillExists) {
        cancelEditing();
        return;
      }

      setWords((current) =>
        current.map((word) =>
          word.id === editingId ? { ...word, ...form } : word
        )
      );
      setEditingId(null);
    } else {
      const newWord = {
        id: crypto.randomUUID(),
        ...form,
        learned: false,
        createdAt: new Date().toISOString(),
      };

      setWords((current) => [newWord, ...current]);
    }

    setForm({
      word: "",
      meaning: "",
      example: "",
      language: form.language,
    });
  }

  function toggleLearned(id) {
    setWords((current) =>
      current.map((word) =>
        word.id === id ? { ...word, learned: !word.learned } : word
      )
    );
  }

  function deleteWord(id) {
    const wordToDelete = words.find((word) => word.id === id);
    if (!wordToDelete) return;

    if (editingId === id) {
      const confirmed = window.confirm(
        `Delete "${wordToDelete.word}"?\n\nThis word is currently being edited. If you delete it, your changes will be lost.`
      );

      if (!confirmed) return;

      setWords((current) => current.filter((word) => word.id !== id));
      cancelEditing();
      return;
    }

    setWords((current) => current.filter((word) => word.id !== id));
  }

  function startEditing(item) {
    setEditingId(item.id);
    setForm({
      word: item.word,
      meaning: item.meaning,
      example: item.example,
      language: item.language,
    });
  }

  function cancelEditing() {
    setEditingId(null);
    setForm({
      word: "",
      meaning: "",
      example: "",
      language: "English",
    });
  }
  function exportJSON() {
    const blob = new Blob(
      [JSON.stringify(words, null, 2)],
      { type: "application/json" }
    );
    downloadFile(blob, "wordvault-backup.json");
  }

  function exportCSV() {
    const headers = ["Word", "Meaning", "Example", "Language", "Learned"];

    const rows = words.map((word) => [
      word.word,
      word.meaning,
      word.example,
      word.language,
      word.learned ? "Yes" : "No",
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers,
      ...rows,
    ].map((row) => row.map(escapeCSV).join(",")).join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    downloadFile(blob, "wordvault-backup.csv");
  }

  function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">W</div>
          <span>WordVault</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <button className="nav-item active">▦ <span>My Vocabulary</span></button>
        <div className="sidebar-note">
          <span className="note-icon">✦</span>
          <div>
            <strong>Small steps,</strong>
            <p>big vocabulary.</p>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="avatar">B</div>
          <div>
            <strong>My Word Space</strong>
            <p>Personal collection</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>My Workspace / Vocabulary</span>
          <span className="local-badge"><span /> Personal library</span>
        </header>

        <section className="page-heading">
          <div>
            <div className="eyebrow">YOUR PERSONAL LANGUAGE SPACE</div>
            <h1>My Vocabulary</h1>
            <p>Collect words. Build knowledge. Learn at your own pace.</p>
          </div>
          <div className="date-label">
            <span>✧</span> Your learning journey
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top"><span>Total words</span><span>◈</span></div>
            <strong>{words.length}</strong>
            <small>Words in your collection</small>
          </div>
          <div className="stat-card">
            <div className="stat-top"><span>Learned</span><span>✓</span></div>
            <strong>{learnedCount}</strong>
            <small>Words you've mastered</small>
          </div>
          <div className="stat-card">
            <div className="stat-top"><span>In progress</span><span>◷</span></div>
            <strong>{words.length - learnedCount}</strong>
            <small>Words to keep practicing</small>
          </div>
          <div className="stat-card progress-card">
            <div className="stat-top"><span>Progress</span><span>↗</span></div>
            <strong>{words.length ? Math.round((learnedCount / words.length) * 100) : 0}%</strong>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${words.length ? (learnedCount / words.length) * 100 : 0}%`,
                }}
              />
            </div>
            <small>Keep up the good work!</small>
          </div>
        </section>

        <section className="workspace-grid">
          <div className="word-section">
            <div className="section-heading">
              <div>
                <h2>Your words</h2>
                <p>Manage and review your vocabulary.</p>
              </div>
              <div className="export-buttons">
                <button onClick={exportJSON}>↓ JSON</button>
                <button onClick={exportCSV}>↓ CSV</button>
                <span className="word-count">{filteredWords.length} words</span>
              </div>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search words or meanings..."
                />
              </div>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                <option value="All">All languages</option>
                <option value="English">English</option>
                <option value="German">German</option>
              </select>
            </div>

            <div className="filter-tabs">
              {["All", "Learning", "Learned"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "filter-tab selected" : "filter-tab"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="word-list">
              {filteredWords.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">✧</div>
                  <h3>{words.length === 0 ? "Your vocabulary starts here" : "No words found"}</h3>
                  <p>
                    {words.length === 0
                      ? "Add your first word using the form on the right."
                      : "Try another search or change your filters."}
                  </p>
                </div>
              ) : (
                filteredWords.map((item) => (
                  <article className="word-card" key={item.id}>
                    <div className="word-main">
                      <div className="word-title-row">
                        <h3>{item.word}</h3>
                        <span className={`language-tag ${item.language.toLowerCase()}`}>
                          {item.language}
                        </span>
                      </div>
                      <p className="word-meaning">{item.meaning}</p>
                      {item.example && <p className="word-example">“{item.example}”</p>}
                    </div>
                    <div className="word-actions">
                      <button
                        className="edit-button"
                        type="button"
                        onClick={() => startEditing(item)}
                        title="Edit word"
                      >
                        ✎ Edit
                      </button>

                      <button
                        className={item.learned ? "status-button learned" : "status-button"}
                        type="button"
                        onClick={() => toggleLearned(item.id)}
                        aria-label={item.learned ? `Mark ${item.word} as learning` : `Mark ${item.word} as learned`}
                        title="Change learning status"
                      >
                        {item.learned ? "✓ Learned" : "○ Learning"}
                      </button>

                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => deleteWord(item.id)}
                        aria-label={`Delete ${item.word}`}
                        title="Delete word"
                      >
                        ×
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>

          <aside className="add-section">
            <div className="form-heading">
              <div className="form-icon">＋</div>
              <div>
                <h2>{editingId ? "Edit word" : "Add a new word"}</h2>
                <p>Grow your vocabulary collection.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Language</label>
              <select
                value={form.language}
                onChange={(event) => setForm({ ...form, language: event.target.value })}
              >
                <option value="English">English</option>
                <option value="German">German</option>
              </select>

              <label>Word <span>*</span></label>
              <input
                value={form.word}
                onChange={(event) => setForm({ ...form, word: event.target.value })}
                placeholder="e.g. Serendipity"
                required
              />

              <label>Meaning <span>*</span></label>
              <input
                value={form.meaning}
                onChange={(event) => setForm({ ...form, meaning: event.target.value })}
                placeholder="Enter the translation..."
                required
              />

              <label>Example sentence</label>
              <textarea
                value={form.example}
                onChange={handleExampleChange}
                placeholder="Write a sentence using this word..."
                rows="4"
              />

              <p className="example-hint">
                Quotation marks are added automatically. No need to type them.
              </p>

              <button
                className="submit-button"
                type="submit"
                disabled={!isFormValid}
              >
                {editingId ? "Save changes" : "＋ Add to vocabulary"}
              </button>

              {editingId && (
                <button
                  className="cancel-button"
                  type="button"
                  onClick={cancelEditing}
                >
                  Cancel editing
                </button>
              )}
            </form>

            <div className="tip-box">
              <span>✦</span>
              <p><strong>Learning tip</strong><br />Add example sentences to remember words in context.</p>
            </div>
          </aside>
        </section>

        <footer className="page-footer">
          <span>WordVault · Your personal vocabulary companion</span>
          <span>Made for curious minds ✦</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
