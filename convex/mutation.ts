
import { mutation} from "./_generated/server";
import { internal } from "./_generated/api"; 
import { v } from "convex/values";

export const createPost = mutation({
  args: {
    title: v.string(),
    slug: v.string(),
    content: v.string(),
  },

  handler: async (ctx, args) => {

    
    const existing = await ctx.db
      .query("posts")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (existing) {
      throw new Error("Post with this slug already exists");
    }

     const key = `posts/${args.slug}.md`;

    await ctx.scheduler.runAfter(0,
      internal.actions.posts.uploadPost,
      { content: args.content , key: key}
    );


    const postId = await ctx.db.insert("posts", {
      title: args.title,
      slug: args.slug,
      contentKey: key,
      authorId: "dev-user",
      published: false,
      updatedAt: Date.now(),
    });

    return { postId };
  },
});




export const schedulePost = mutation({
    args: {
      postId: v.id("posts"),
      publishAt: v.number()
    },

    handler: async(ctx, args) => {
      await ctx.db.patch(args.postId, 
        {
        publishAt: args.publishAt,
      });

     await ctx.scheduler.runAt(
      args.publishAt,
      internal.internalMutation.publishPost,
      {postId: args.postId}
     );

     return {scheduled: true}
    }

});

export const deletePost = mutation({
  args: { postId: v.id("posts"),
  },

  handler: async(ctx, args) => {
    const post = await ctx.db.get(args.postId);

    if(!post){
      throw new Error("Post not found");

    }

    if (!post.contentKey) {
      throw new Error("Post has no content key");
    }

    await ctx.scheduler.runAfter(0, internal.actions.posts.deletePost,
      {contentKey: post.contentKey}
    );

    await ctx.db.delete(args.postId);

    return { success: true };
  }
});

export const editPost = mutation({
  args: {
    postId: v.id("posts"),
    title: v.string(),
    slug: v.string(),
    content: v.optional(v.string()),
  },

  handler: async (ctx, args) => {
    const post = await ctx.db.get(args.postId);

    if (!post) {
      throw new Error("Post not found");
    }

    if (args.content && post.contentKey) {
      await ctx.scheduler.runAfter(
        0,
        internal.actions.posts.updatePostContent,
        {
          contentKey: post.contentKey,
          content: args.content,
        }
      );
    }
    await ctx.db.patch(args.postId, {
      title: args.title,
      slug: args.slug,
      updatedAt: Date.now(),
    });

    return { success: true };
  },
});

