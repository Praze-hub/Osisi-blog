import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function SchedulePost({ postId }: { postId: string }) {
  const schedulePost = useMutation(api.mutation.schedulePost);
  const [dateTime, setDateTime] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSchedule = async () => {
    if (!dateTime) return;
    setStatus("loading");
    try {
      const publishAt = new Date(dateTime).getTime();
      await schedulePost({ postId: postId as any, publishAt });
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
    }
  };

  const formatted = dateTime
    ? new Date(dateTime).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
    : null;

  return (
    <>
      <style>{`
        .sp-label {
          display: block; font-size: 0.7rem; letter-spacing: 0.15em;
          text-transform: uppercase; color: #7a7060; margin-bottom: 0.5rem;
          font-family: 'DM Sans', sans-serif;
        }
        .sp-row { display: flex; gap: 0.75rem; align-items: flex-end; }
        .sp-input {
          flex: 1; background: #1a1814; border: 1px solid #2e2b25;
          border-radius: 2px; color: #f0ebe0; font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; padding: 0.7rem 0.9rem;
          outline: none; transition: border-color 0.2s;
          color-scheme: dark;
        }
        .sp-input:focus { border-color: #c9a84c; }
        .sp-btn {
          padding: 0.7rem 1.2rem; background: transparent;
          border: 1px solid #c9a84c; color: #c9a84c;
          font-family: 'DM Sans', sans-serif; font-size: 0.78rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer; transition: all 0.2s;
          white-space: nowrap;
        }
        .sp-btn:hover { background: #c9a84c; color: #0f0e0c; }
        .sp-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .sp-preview {
          margin-top: 0.6rem; font-size: 0.78rem; color: #7a7060;
          font-family: 'DM Sans', sans-serif;
        }
        .sp-preview span { color: #c9a84c; }
        .sp-status {
          margin-top: 0.75rem; font-size: 0.8rem; font-family: 'DM Sans', sans-serif;
        }
        .sp-status.success { color: #6abf6a; }
        .sp-status.error { color: #bf6a6a; }
      `}</style>

      <div>
        <label className="sp-label">Publish Date & Time</label>
        <div className="sp-row">
          <input
            type="datetime-local"
            className="sp-input"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />
          <button className="sp-btn" onClick={handleSchedule} disabled={status === "loading" || !dateTime}>
            {status === "loading" ? "Scheduling..." : "Schedule"}
          </button>
        </div>

        {formatted && (
          <p className="sp-preview">Will publish on <span>{formatted}</span></p>
        )}

        {status === "success" && <p className="sp-status success">✓ Post scheduled successfully</p>}
        {status === "error" && <p className="sp-status error">✗ Failed to schedule post</p>}
      </div>
    </>
  );
}
