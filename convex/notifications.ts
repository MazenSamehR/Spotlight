import { query } from "./_generated/server";
import { getAuthanticatedUser } from "./users";

export const getNotifications = query({
  handler: async (ctx) => {
    const currentUser = await getAuthanticatedUser(ctx);
    const notifications = await ctx.db
      .query("notification")
      .withIndex("by_receiver", (q) => q.eq("receiverId", currentUser._id))
      .order("desc")
      .collect();

    const notificationsWithInfo = await Promise.all(
      notifications.map(async (notification) => {
        const sender = (await ctx.db.get("users", notification.senderId))!;
        let post = null;
        let comment = null;

        if (notification.postId) {
          post = await ctx.db.get("posts", notification.postId);
        }

        if (notification.type === "comment" && notification.commentId) {
          comment = await ctx.db.get(notification.commentId);
        }

        return {
          ...notification,
          sender: {
            _id: sender._id,
            username: sender.username,
            image: sender.image,
          },
          post,
          comment: comment?.content,
        };
      }),
    );

    return notificationsWithInfo;
  },
});
