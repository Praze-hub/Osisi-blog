

import { useQuery, useAction } from "convex/react";
import { api } from "../convex/_generated/api";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = useQuery(api.queries.getPostBySlug, { slug: slug! });
  const fetchContent = useAction(api.actions.posts.getPostContent);
  const [content, setContent] = useState<string | null>(null);
  const [contentLoading, setContentLoading] = useState(false);

  useEffect(() => {
    if (post?.contentKey) {
      setContentLoading(true);
      fetchContent({ contentKey: post.contentKey })
        .then(setContent)
        .catch(() => setContent(null))
        .finally(() => setContentLoading(false));
    }
  }, [post?.contentKey]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@400;500&display=swap');

        .bp-wrap {
          min-height: 100vh;
          background: #0f0e0c;
          font-family: 'DM Sans', sans-serif;
          padding: 0 2rem 8rem;
        }

        .bp-back {
          max-width: 680px;
          margin: 0 auto;
          padding: 2rem 0 0;
        }

        .bp-back-btn {
          background: none;
          border: none;
          color: #4a4640;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .bp-back-btn:hover { color: #c9a84c; }

        .bp-header {
          max-width: 680px;
          margin: 0 auto;
          padding: 3.5rem 0 3rem;
          border-bottom: 1px solid #2e2b25;
          animation: fadeUp 0.5s ease forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .bp-label {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a84c;
          margin-bottom: 1.25rem;
        }

        .bp-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.2rem);
          color: #f0ebe0;
          line-height: 1.15;
          margin: 0 0 1.5rem;
        }

        .bp-meta {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-size: 0.78rem;
          color: #4a4640;
        }

        .bp-meta-dot {
          width: 3px;
          height: 3px;
          background: #4a4640;
          border-radius: 50%;
        }

        .bp-body {
          max-width: 680px;
          margin: 3rem auto 0;
          animation: fadeUp 0.6s 0.1s ease forwards;
          opacity: 0;
        }

        /* ── Markdown styles ── */
        .bp-markdown {
          font-size: 1.05rem;
          line-height: 1.85;
          color: #c8c0b0;
          word-break: break-word;
        }

        .bp-markdown p {
          margin-bottom: 1.5rem;
        }

        .bp-markdown h1,
        .bp-markdown h2,
        .bp-markdown h3,
        .bp-markdown h4 {
          font-family: 'Playfair Display', serif;
          color: #f0ebe0;
          line-height: 1.2;
          margin: 2.5rem 0 1rem;
        }

        .bp-markdown h1 { font-size: 2rem; }
        .bp-markdown h2 { font-size: 1.5rem; border-bottom: 1px solid #2e2b25; padding-bottom: 0.5rem; }
        .bp-markdown h3 { font-size: 1.2rem; }
        .bp-markdown h4 { font-size: 1rem; color: #c9a84c; }

        .bp-markdown strong {
          color: #f0ebe0;
          font-weight: 500;
        }

        .bp-markdown em {
          color: #a89880;
          font-style: italic;
        }

        .bp-markdown a {
          color: #c9a84c;
          text-decoration: underline;
          text-decoration-color: #4a3a1a;
          transition: text-decoration-color 0.2s;
        }

        .bp-markdown a:hover {
          text-decoration-color: #c9a84c;
        }

        .bp-markdown ul,
        .bp-markdown ol {
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .bp-markdown li {
          margin-bottom: 0.4rem;
        }

        .bp-markdown ul li::marker { color: #c9a84c; }
        .bp-markdown ol li::marker { color: #c9a84c; font-size: 0.9rem; }

        .bp-markdown blockquote {
          border-left: 3px solid #c9a84c;
          margin: 2rem 0;
          padding: 0.75rem 0 0.75rem 1.5rem;
          background: #1a1814;
          border-radius: 0 2px 2px 0;
          color: #a89880;
          font-style: italic;
        }

        .bp-markdown blockquote p { margin-bottom: 0; }

        .bp-markdown code {
          background: #1a1814;
          border: 1px solid #2e2b25;
          border-radius: 3px;
          padding: 0.15em 0.45em;
          font-size: 0.88em;
          color: #c9a84c;
          font-family: 'Courier New', monospace;
        }

        .bp-markdown pre {
          background: #1a1814;
          border: 1px solid #2e2b25;
          border-radius: 4px;
          padding: 1.25rem 1.5rem;
          overflow-x: auto;
          margin-bottom: 1.5rem;
        }

        .bp-markdown pre code {
          background: none;
          border: none;
          padding: 0;
          font-size: 0.9rem;
          color: #c8c0b0;
        }

        .bp-markdown table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 1.5rem;
          font-size: 0.92rem;
        }

        .bp-markdown th {
          background: #1a1814;
          color: #f0ebe0;
          font-weight: 500;
          text-align: left;
          padding: 0.65rem 1rem;
          border-bottom: 2px solid #2e2b25;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .bp-markdown td {
          padding: 0.65rem 1rem;
          border-bottom: 1px solid #1e1c18;
          color: #c8c0b0;
        }

        .bp-markdown tr:hover td { background: #1a1814; }

        .bp-markdown hr {
          border: none;
          border-top: 1px solid #2e2b25;
          margin: 2.5rem 0;
        }

        .bp-markdown input[type="checkbox"] {
          accent-color: #c9a84c;
          margin-right: 0.4rem;
        }

        /* Divider & footer */
        .bp-divider {
          border: none;
          border-top: 1px solid #2e2b25;
          margin: 4rem 0 3rem;
        }

        .bp-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .bp-footer-label {
          font-size: 0.75rem;
          color: #4a4640;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .bp-footer-brand {
          font-family: 'Playfair Display', serif;
          font-size: 1rem;
          color: #f0ebe0;
        }

        .bp-footer-brand span { color: #c9a84c; }

        /* Skeletons */
        .bp-loading {
          max-width: 680px;
          margin: 4rem auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bp-skel-title {
          height: 56px;
          width: 75%;
          background: linear-gradient(90deg, #1a1814 25%, #2e2b25 50%, #1a1814 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 2px;
        }

        .bp-skel-line {
          height: 18px;
          background: linear-gradient(90deg, #1a1814 25%, #2e2b25 50%, #1a1814 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 2px;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .bp-content-loading {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        /* Not found */
        .bp-notfound {
          max-width: 680px;
          margin: 6rem auto;
          text-align: center;
          color: #4a4640;
        }

        .bp-notfound-icon {
          font-size: 3rem;
          opacity: 0.2;
          margin-bottom: 1rem;
        }

        .bp-notfound h2 {
          font-family: 'Playfair Display', serif;
          color: #f0ebe0;
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
        }
      `}</style>

      <div className="bp-wrap">
        <div className="bp-back">
          <button className="bp-back-btn" onClick={() => navigate("/blog")}>
            ← Back to Blog
          </button>
        </div>

        {post === undefined ? (
          <div className="bp-loading">
            <div className="bp-skel-title" />
            <div className="bp-skel-line" style={{ width: "40%" }} />
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[100, 90, 95, 80, 92].map((w, i) => (
                <div key={i} className="bp-skel-line" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ) : post === null ? (
          <div className="bp-notfound">
            <div className="bp-notfound-icon">✦</div>
            <h2>Post not found</h2>
            <p>This post may have been moved or deleted.</p>
            <button
              className="bp-back-btn"
              style={{ margin: "1.5rem auto 0", justifyContent: "center" }}
              onClick={() => navigate("/blog")}
            >
              ← Return to blog
            </button>
          </div>
        ) : (
          <>
            <div className="bp-header">
              <p className="bp-label">The Osisi Blog</p>
              <h1 className="bp-title">{post.title}</h1>
              <div className="bp-meta">
                <span>
                  {post.updatedAt
                    ? new Date(post.updatedAt).toLocaleDateString("en-US", {
                        year: "numeric", month: "long", day: "numeric",
                      })
                    : "Published"}
                </span>
                <span className="bp-meta-dot" />
                <span>/{post.slug}</span>
              </div>
            </div>

            <div className="bp-body">
              {contentLoading ? (
                <div className="bp-content-loading">
                  {[100, 90, 95, 80, 92, 88, 96].map((w, i) => (
                    <div key={i} className="bp-skel-line" style={{ width: `${w}%` }} />
                  ))}
                </div>
              ) : content ? (
                <div className="bp-markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                  </ReactMarkdown>
                </div>
              ) : (
                <em style={{ color: "#4a4640" }}>Content could not be loaded.</em>
              )}

              <hr className="bp-divider" />

              <div className="bp-footer">
                <span className="bp-footer-label">End of post</span>
                <span className="bp-footer-brand">
                  Osisi <span>Blog</span>
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}