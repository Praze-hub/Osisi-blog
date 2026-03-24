

"use node";
import { internal } from "../_generated/api";
import { internalAction, action } from "../_generated/server";
import { r2 } from "../lib/r2";
import {GetObjectCommand, DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { v } from "convex/values";

export const uploadPost = internalAction({
  args: {
    content: v.string(),
    key: v.string(),
  },
  handler: async (ctx, args) => {

    try {
      await r2.send(
        new PutObjectCommand({
          Bucket: process.env.R2_BUCKET_NAME!,
          Key: args.key,
          Body: args.content,
          ContentType: "text/markdown",
        })
      );
    } catch (err) {
      console.error("Failed to upload to R2:", err);
      throw new Error("Failed to upload to R2");
    }

  },
});

export const deletePost = internalAction({
  args: { contentKey: v.string()},

  handler: async (ctx, args) => {
    if (!args.contentKey)
      throw new Error(" No content key is provided")

    try{
      await r2.send(
      new DeleteObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: args.contentKey,
      })
    );
    } catch(err){
      console.error("Failed to delete file from R2:", err);
      throw new Error("Failed to delete file from Cloudflare R2")
    }
    
    return { success: true };

  }
})



export const updatePostContent = internalAction({
  args: {
    contentKey: v.string(),
    content: v.string(),
  },

  handler: async (ctx, args) => {
    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: args.contentKey,
        Body: args.content,
        ContentType: "text/markdown",
      })
    );

    return args.contentKey;
  },
});

export const getPostContent = action({
  args: { contentKey: v.string() },
  handler: async (ctx, args) => {
    try {
      const response = await r2.send(
        new GetObjectCommand({
          Bucket: process.env.R2_BUCKET_NAME!,
          Key: args.contentKey,
        })
      );

      const content = await response.Body?.transformToString("utf-8");
      return content ?? null;
    } catch (err) {
      console.error("Failed to fetch content from R2:", err);
      throw new Error("Failed to fetch content from R2");
    }
  },
});