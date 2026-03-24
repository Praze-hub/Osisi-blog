import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

type DeletePostProps = { postId: string };

export default function DeletePost({ postId }: DeletePostProps) {
  const deletePost = useMutation(api.mutation.deletePost);

  const handleDelete = async () => {
    const ok = window.confirm("Are you sure you want to delete this post? This cannot be undone.");
    if (!ok) return;
    await deletePost({ postId });
  };

  return (
    <>
      <style>{`
        .dp-btn {
          padding: 0.45rem 0.9rem;
          background: transparent;
          border: 1px solid #3a2a2a;
          color: #7a4a4a;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .dp-btn:hover {
          background: #2a1a1a;
          border-color: #bf6a6a;
          color: #bf6a6a;
        }
      `}</style>
      <button className="dp-btn" onClick={handleDelete}>Delete</button>
    </>
  );
}
