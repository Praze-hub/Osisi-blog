import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function EditPost({ post }: any) {
  const editPost = useMutation(api.mutation.editPost);
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleUpdate = async () => {
    setStatus("loading");
    try {
      await editPost({ postId: post._id, title, slug, content: content || undefined });
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <style>{`
        .ep-field { margin-bottom: 1.2rem; }
        .ep-label {
          display: block; font-size: 0.7rem; letter-spacing: 0.15em;
          text-transform: uppercase; color: #7a7060; margin-bottom: 0.4rem;
          font-family: 'DM Sans', sans-serif;
        }
        .ep-input, .ep-textarea {
          width: 100%; background: #1a1814; border: 1px solid #2e2b25;
          border-radius: 2px; color: #f0ebe0; font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; padding: 0.7rem 0.9rem; box-sizing: border-box;
          outline: none; transition: border-color 0.2s;
        }
        .ep-input:focus, .ep-textarea:focus { border-color: #c9a84c; }
        .ep-textarea { resize: vertical; min-height: 120px; line-height: 1.6; }
        .ep-row { display: flex; gap: 0.75rem; }
        .ep-row .ep-field { flex: 1; }
        .ep-btn {
          padding: 0.7rem 1.5rem; background: transparent;
          border: 1px solid #c9a84c; color: #c9a84c;
          font-family: 'DM Sans', sans-serif; font-size: 0.78rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer; transition: all 0.2s;
        }
        .ep-btn:hover { background: #c9a84c; color: #0f0e0c; }
        .ep-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .ep-status {
          margin-top: 0.75rem; font-size: 0.8rem; font-family: 'DM Sans', sans-serif;
        }
        .ep-status.success { color: #6abf6a; }
        .ep-status.error { color: #bf6a6a; }
      `}</style>

      <div>
        <div className="ep-row">
          <div className="ep-field">
            <label className="ep-label">Title</label>
            <input className="ep-input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="ep-field">
            <label className="ep-label">Slug</label>
            <input className="ep-input" value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
        </div>

        <div className="ep-field">
          <label className="ep-label">Content <span style={{ color: "#4a4640" }}>(leave blank to keep current)</span></label>
          <textarea
            className="ep-textarea"
            placeholder="New content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <button className="ep-btn" onClick={handleUpdate} disabled={status === "loading"}>
          {status === "loading" ? "Saving..." : "Save Changes"}
        </button>

        {status === "success" && <p className="ep-status success">✓ Post updated successfully</p>}
        {status === "error" && <p className="ep-status error">✗ Something went wrong</p>}
      </div>
    </>
  );
}
