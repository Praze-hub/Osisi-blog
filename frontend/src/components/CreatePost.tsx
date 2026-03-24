

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function CreatePost() {
  const createPost = useMutation(api.mutation.createPost);
  const schedulePost = useMutation(api.mutation.schedulePost);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Scheduling state
  const [createdPostId, setCreatedPostId] = useState<Id<"posts"> | null>(null);
  const [dateTime, setDateTime] = useState("");
  const [scheduleStatus, setScheduleStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [preview, setPreview] = useState(false);

  const autoSlug = (val: string) =>
    val.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (!slug) setSlug(autoSlug(e.target.value));
  };

  const handleSubmit = async () => {
    if (!title || !slug || !content) {
      setErrorMsg("All fields are required.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const result = await createPost({ title, slug, content });
      setCreatedPostId((result as any).postId as Id<"posts">);
      setStatus("success");
      setTitle("");
      setSlug("");
      setContent("");
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  const handleSchedule = async () => {
    if (!dateTime || !createdPostId) return;
    setScheduleStatus("loading");
    try {
      const publishAt = new Date(dateTime).getTime();
      await schedulePost({ postId: createdPostId, publishAt });
      setScheduleStatus("success");
    } catch {
      setScheduleStatus("error");
    }
  };

  const handleNewPost = () => {
    setCreatedPostId(null);
    setStatus("idle");
    setScheduleStatus("idle");
    setDateTime("");
  };

  const formattedDate = dateTime
    ? new Date(dateTime).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
    : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap');

        .cp-wrap {
          min-height: 100vh;
          background: #0f0e0c;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          font-family: 'DM Sans', sans-serif;
        }

        .cp-card {
          background: #1a1814;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          padding: 3rem;
          width: 100%;
          max-width: 640px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.6);
          animation: fadeUp 0.5s ease forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .cp-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a84c;
          margin-bottom: 0.5rem;
        }

        .cp-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #f0ebe0;
          margin: 0 0 2.5rem 0;
          line-height: 1.2;
        }

        .cp-field { margin-bottom: 1.5rem; }

        .cp-label {
          display: block;
          font-size: 0.72rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #7a7060;
          margin-bottom: 0.5rem;
        }

        .cp-input, .cp-textarea, .cp-datetime {
          width: 100%;
          background: #0f0e0c;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          color: #f0ebe0;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          padding: 0.8rem 1rem;
          box-sizing: border-box;
          outline: none;
          transition: border-color 0.2s;
        }

        .cp-input:focus, .cp-textarea:focus, .cp-datetime:focus {
          border-color: #c9a84c;
        }

        .cp-datetime { color-scheme: dark; }

        .cp-textarea {
          resize: vertical;
          min-height: 160px;
          line-height: 1.6;
        }

        .cp-slug-note {
          font-size: 0.75rem;
          color: #4a4640;
          margin-top: 0.35rem;
        }

        .cp-btn {
          width: 100%;
          padding: 0.9rem;
          background: #c9a84c;
          color: #0f0e0c;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          margin-top: 0.5rem;
        }

        .cp-btn:hover { background: #e0bb5f; }
        .cp-btn:active { transform: scale(0.99); }
        .cp-btn:disabled { background: #3a3520; color: #6a5f30; cursor: not-allowed; }

        .cp-btn-outline {
          width: 100%;
          padding: 0.9rem;
          background: transparent;
          color: #c9a84c;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: 1px solid #c9a84c;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 0.75rem;
        }

        .cp-btn-outline:hover { background: #c9a84c; color: #0f0e0c; }
        .cp-btn-outline:disabled { opacity: 0.4; cursor: not-allowed; }

        .cp-feedback {
          margin-top: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 2px;
          font-size: 0.85rem;
          text-align: center;
        }

        .cp-feedback.success {
          background: #1a2a1a;
          border: 1px solid #2a4a2a;
          color: #6abf6a;
        }

        .cp-feedback.error {
          background: #2a1a1a;
          border: 1px solid #4a2a2a;
          color: #bf6a6a;
        }

        .cp-divider {
          border: none;
          border-top: 1px solid #2e2b25;
          margin: 2rem 0;
        }

        .cp-preview {
          min-height: 160px;
          background: #0f0e0c;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          padding: 1rem;
        }

        .cp-md { font-size: 0.95rem; line-height: 1.75; color: #c8c0b0; }
        .cp-md h1, .cp-md h2, .cp-md h3 { font-family: 'Playfair Display', serif; color: #f0ebe0; margin: 1.25rem 0 0.5rem; }
        .cp-md h1 { font-size: 1.5rem; }
        .cp-md h2 { font-size: 1.25rem; border-bottom: 1px solid #2e2b25; padding-bottom: 0.3rem; }
        .cp-md h3 { font-size: 1.05rem; }
        .cp-md p { margin-bottom: 1rem; }
        .cp-md strong { color: #f0ebe0; }
        .cp-md em { color: #a89880; }
        .cp-md a { color: #c9a84c; }
        .cp-md ul, .cp-md ol { padding-left: 1.25rem; margin-bottom: 1rem; }
        .cp-md li { margin-bottom: 0.3rem; }
        .cp-md ul li::marker, .cp-md ol li::marker { color: #c9a84c; }
        .cp-md blockquote { border-left: 3px solid #c9a84c; padding: 0.5rem 0 0.5rem 1rem; background: #1a1814; color: #a89880; font-style: italic; margin: 1rem 0; }
        .cp-md blockquote p { margin: 0; }
        .cp-md code { background: #1a1814; border: 1px solid #2e2b25; border-radius: 3px; padding: 0.1em 0.4em; font-size: 0.85em; color: #c9a84c; }
        .cp-md pre { background: #1a1814; border: 1px solid #2e2b25; border-radius: 3px; padding: 1rem; overflow-x: auto; margin-bottom: 1rem; }
        .cp-md pre code { background: none; border: none; color: #c8c0b0; padding: 0; }
        .cp-md hr { border: none; border-top: 1px solid #2e2b25; margin: 1.5rem 0; }
        .cp-md table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; font-size: 0.88rem; }
        .cp-md th { background: #1a1814; color: #f0ebe0; padding: 0.5rem 0.75rem; border-bottom: 2px solid #2e2b25; text-align: left; }
        .cp-md td { padding: 0.5rem 0.75rem; border-bottom: 1px solid #1e1c18; }

        .cp-schedule-section {
          margin-top: 1.5rem;
          padding: 1.5rem;
          background: #0f0e0c;
          border: 1px solid #2e2b25;
          border-radius: 2px;
        }

        .cp-schedule-heading {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          color: #f0ebe0;
          margin: 0 0 0.3rem;
        }

        .cp-schedule-sub {
          font-size: 0.78rem;
          color: #4a4640;
          margin: 0 0 1.25rem;
        }

        .cp-date-preview {
          font-size: 0.78rem;
          color: #7a7060;
          margin-top: 0.4rem;
        }

        .cp-date-preview span { color: #c9a84c; }

        .cp-new-post-btn {
          width: 100%;
          margin-top: 1rem;
          padding: 0.7rem;
          background: transparent;
          border: 1px solid #2e2b25;
          color: #4a4640;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cp-new-post-btn:hover { border-color: #4a4640; color: #7a7060; }
      `}</style>

      <div className="cp-wrap">
        <div className="cp-card">
          <p className="cp-eyebrow">Blog CMS</p>

          {/* ── Post created — show schedule section ── */}
          {status === "success" && createdPostId ? (
            <>
              <h1 className="cp-title">Post Created ✓</h1>
              <div className="cp-feedback success" style={{ marginTop: 0, marginBottom: "1.5rem" }}>
                Your post was saved successfully.
              </div>

              <div className="cp-schedule-section">
                <h2 className="cp-schedule-heading">Schedule Publishing</h2>
                <p className="cp-schedule-sub">
                  Optionally set a future date to publish this post automatically.
                </p>

                <div className="cp-field" style={{ marginBottom: "0.5rem" }}>
                  <label className="cp-label">Publish Date & Time</label>
                  <input
                    type="datetime-local"
                    className="cp-datetime"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                  />
                  {formattedDate && (
                    <p className="cp-date-preview">
                      Will publish on <span>{formattedDate}</span>
                    </p>
                  )}
                </div>

                <button
                  className="cp-btn-outline"
                  onClick={handleSchedule}
                  disabled={!dateTime || scheduleStatus === "loading" || scheduleStatus === "success"}
                >
                  {scheduleStatus === "loading" ? "Scheduling..." : scheduleStatus === "success" ? "Scheduled ✓" : "Schedule Post"}
                </button>

                {scheduleStatus === "success" && (
                  <div className="cp-feedback success">✓ Post scheduled for {formattedDate}</div>
                )}
                {scheduleStatus === "error" && (
                  <div className="cp-feedback error">✗ Failed to schedule. Try again.</div>
                )}
              </div>

              <button className="cp-new-post-btn" onClick={handleNewPost}>
                + Write another post
              </button>
            </>
          ) : (
            /* ── Create post form ── */
            <>
              <h1 className="cp-title">New Post</h1>

              <div className="cp-field">
                <label className="cp-label">Title</label>
                <input
                  className="cp-input"
                  placeholder="Enter post title..."
                  value={title}
                  onChange={handleTitleChange}
                />
              </div>

              <div className="cp-field">
                <label className="cp-label">Slug</label>
                <input
                  className="cp-input"
                  placeholder="my-post-slug"
                  value={slug}
                  onChange={(e) => setSlug(autoSlug(e.target.value))}
                />
                <p className="cp-slug-note">Auto-generated from title. Edit if needed.</p>
              </div>

              <hr className="cp-divider" />

              <div className="cp-field">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <label className="cp-label" style={{ margin: 0 }}>Content</label>
                  <div style={{ display: "flex", gap: "0.25rem" }}>
                    {["Write", "Preview"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setPreview(tab === "Preview")}
                        style={{
                          padding: "0.3rem 0.8rem",
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          fontFamily: "'DM Sans', sans-serif",
                          background: (preview ? tab === "Preview" : tab === "Write") ? "#c9a84c" : "transparent",
                          color: (preview ? tab === "Preview" : tab === "Write") ? "#0f0e0c" : "#7a7060",
                          border: "1px solid",
                          borderColor: (preview ? tab === "Preview" : tab === "Write") ? "#c9a84c" : "#2e2b25",
                          borderRadius: "2px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {preview ? (
                  <div className="cp-preview">
                    {content ? (
                      <div className="cp-md">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p style={{ color: "#4a4640", fontSize: "0.9rem", fontStyle: "italic" }}>
                        Nothing to preview yet. Write some markdown on the left.
                      </p>
                    )}
                  </div>
                ) : (
                  <textarea
                    className="cp-textarea"
                    placeholder={"Write your content in markdown...\n\n# Heading\n**bold**, _italic_, `code`\n\n> blockquote"}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                )}
              </div>

              <button
                className="cp-btn"
                onClick={handleSubmit}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Saving..." : "Save Post"}
              </button>

              {status === "error" && (
                <div className="cp-feedback error">✗ {errorMsg}</div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}