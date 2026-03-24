import { MutationCtx } from "../_generated/server";


export async function requireEditor(ctx: MutationCtx){
    const identity = await ctx.auth.getUserIdentity();

    if (!identity){
        throw new Error("Not authenticated");
    }

    const user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject)
    )
    .unique();

    if (!user || (user.role !== "editor" && user.role !== "admin")){
        throw new Error("Unauthorized");
    }

    return user;
}