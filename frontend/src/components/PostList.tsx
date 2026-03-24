import { useQuery } from "convex/react";
import { useState } from "react";
import DeletePost from "./DeletePost";
import EditPost from "./EditPost";
import SchedulePost from "./SchedulePost";
import { api } from "../convex/_generated/api";

export default function PostList() {
  const posts = useQuery(api.queries.getPublishedPosts);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Record<string, "edit" | "schedule">>({});

  if (!posts) return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap');
        .pl-loading {
          min-height: 100vh; background: #0f0e0c;
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Sans', sans-serif; color: #4a4640;
          letter-spacing: 0.15em; font-size: 0.8rem; text-transform: uppercase;
        }
        .pl-spinner {
          width: 20px; height: 20px; border: 2px solid #2e2b25;
          border-top-color: #c9a84c; border-radius: 50%;
          animation: spin 0.8s linear infinite; margin-right: 1rem;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
      <div className="pl-loading">
        <div className="pl-spinner" />
        Loading posts...
      </div>
    </>
  );

  const toggle = (id: string) => setExpandedId(expandedId === id ? null : id);
  const setTab = (id: string, tab: "edit" | "schedule") =>
    setActiveTab((prev) => ({ ...prev, [id]: tab }));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap');

        .pl-wrap {
          min-height: 100vh;
          background: #0f0e0c;
          padding: 3rem 2rem;
          font-family: 'DM Sans', sans-serif;
        }

        .pl-header {
          max-width: 720px;
          margin: 0 auto 3rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          border-bottom: 1px solid #2e2b25;
          padding-bottom: 1.5rem;
        }

        .pl-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a84c;
          margin-bottom: 0.4rem;
        }

        .pl-heading {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #f0ebe0;
          margin: 0;
        }

        .pl-count {
          font-size: 0.8rem;
          color: #4a4640;
          letter-spacing: 0.05em;
        }

        .pl-list {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .pl-item {
          background: #1a1814;
          border: 1px solid #2e2b25;
          border-radius: 2px;
          overflow: hidden;
          transition: border-color 0.2s;
          animation: fadeUp 0.4s ease forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .pl-item:hover { border-color: #3e3b35; }

        .pl-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          cursor: pointer;
          gap: 1rem;
        }

        .pl-item-left { flex: 1; min-width: 0; }

        .pl-item-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          color: #f0ebe0;
          margin: 0 0 0.25rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pl-item-slug {
          font-size: 0.75rem;
          color: #4a4640;
          letter-spacing: 0.05em;
        }

        .pl-item-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .pl-chevron {
          color: #4a4640;
          font-size: 0.7rem;
          transition: transform 0.2s;
        }

        .pl-chevron.open { transform: rotate(180deg); }

        .pl-panel {
          border-top: 1px solid #2e2b25;
          background: #0f0e0c;
        }

        .pl-tabs {
          display: flex;
          border-bottom: 1px solid #2e2b25;
        }

        .pl-tab {
          padding: 0.7rem 1.5rem;
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #4a4640;
          cursor: pointer;
          border: none;
          background: none;
          border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
          font-family: 'DM Sans', sans-serif;
        }

        .pl-tab.active {
          color: #c9a84c;
          border-bottom-color: #c9a84c;
        }

        .pl-tab-content { padding: 1.5rem; }

        .pl-empty {
          max-width: 720px;
          margin: 4rem auto;
          text-align: center;
          color: #4a4640;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
        }

        .pl-empty-icon { font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.3; }
      `}</style>

      <div className="pl-wrap">
        <div className="pl-header">
          <div>
            <p className="pl-eyebrow">Blog CMS</p>
            <h1 className="pl-heading">All Posts</h1>
          </div>
          <span className="pl-count">{posts.length} {posts.length === 1 ? "post" : "posts"}</span>
        </div>

        {posts.length === 0 ? (
          <div className="pl-empty">
            <div className="pl-empty-icon">✦</div>
            <p>No posts yet. Create your first one.</p>
          </div>
        ) : (
          <div className="pl-list">
            {posts.map((post: any, i: number) => {
              const isOpen = expandedId === post._id;
              const tab = activeTab[post._id] || "edit";
              return (
                <div key={post._id} className="pl-item" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="pl-item-header" onClick={() => toggle(post._id)}>
                    <div className="pl-item-left">
                      <h3 className="pl-item-title">{post.title}</h3>
                      <span className="pl-item-slug">/{post.slug}</span>
                    </div>
                    <div className="pl-item-actions" onClick={(e) => e.stopPropagation()}>
                      <DeletePost postId={post._id} />
                    </div>
                    <span className={`pl-chevron ${isOpen ? "open" : ""}`}>▼</span>
                  </div>

                  {isOpen && (
                    <div className="pl-panel">
                      <div className="pl-tabs">
                        <button
                          className={`pl-tab ${tab === "edit" ? "active" : ""}`}
                          onClick={() => setTab(post._id, "edit")}
                        >Edit</button>
                        <button
                          className={`pl-tab ${tab === "schedule" ? "active" : ""}`}
                          onClick={() => setTab(post._id, "schedule")}
                        >Schedule</button>
                      </div>
                      <div className="pl-tab-content">
                        {tab === "edit" && <EditPost post={post} />}
                        {tab === "schedule" && <SchedulePost postId={post._id} />}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
