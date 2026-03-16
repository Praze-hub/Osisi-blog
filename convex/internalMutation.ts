import { internalAction, internalMutation, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createPost = internalMutation({
  args: {
    title: v.string(),
    slug: v.string(),
    contentKey: v.string(),
  },

  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("posts")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (existing) {
      throw new Error("Post with this slug already exists");
    }


    const postId = await ctx.db.insert("posts", {
      title: args.title,
      slug: args.slug,
      contentKey: args.contentKey,
      authorId: "dev-user",
      published: false,
      updatedAt: Date.now(),
    });

    return postId;
  },
});


export const publishPost = internalMutation({
  args: { postId: v.id("posts") },
  handler: async (ctx, args) => {

    await ctx.db.patch(args.postId, { published: true, updatedAt: Date.now() });
    return { success: true };
  },
});
