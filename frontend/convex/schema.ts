import { defineSchema, defineTable } from "convex/server";
import {v} from "convex/values";

export default defineSchema({
    users: defineTable({
        clerkId: v.string(),
        email: v.string(),
        name: v.string(),
        role: v.union(
            v.literal("admin"),
            v.literal("editor"),
            v.literal("viewer")
        ),
    }).index("by_clerkId", ["clerkId"]),

    posts: defineTable({
        title: v.string(),
        slug: v.string(),
        contentKey: v.optional(v.string()), 
        coverImageKey: v.optional(v.string()),
        authorId: v.string(),
        published: v.boolean(),
        publishAt: v.optional(v.number()),
        updatedAt: v.number(),
    }).index("by_slug", ["slug"])
      .index("by_publishAt", ["publishAt"])
});

