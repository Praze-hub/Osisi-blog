import { query } from "./_generated/server";
import { v } from "convex/values";

export const getPublishedPosts = query({
  handler: async (ctx) => {
    const posts = await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("published"), true))
      .collect();

    return posts;
  },
});


export const getPostBySlug = query({
  args: { slug: v.string() },

  handler: async (ctx, args) => {
    return await ctx.db
      .query("posts")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const getPostById = query({
  args: { postId: v.id("posts") },

  handler: async (ctx, args) => {
    return await ctx.db.get(args.postId);
  },
});

export const getScheduledPosts = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("posts")
      .filter((q) =>
        q.and(
          q.eq(q.field("published"), false),
          q.neq(q.field("publishAt"), undefined)
        )
      )
      .collect();
  },
});