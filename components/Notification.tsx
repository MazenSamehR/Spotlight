import { COLORS } from "@/constants/theme";
import { Id } from "@/convex/_generated/dataModel";
import { styles } from "@/styles/notifications.style";
import { Ionicons } from "@expo/vector-icons";
import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type NotificationProps = {
  sender: {
    _id: Id<"users">;
    username: string;
    image: string;
  };
  post: {
    imageUrl: string;
  } | null;
  comment: string | undefined;
  _creationTime: number;
  type: "like" | "comment" | "follow";
};

export default function Notification({
  notification,
}: {
  notification: NotificationProps;
}) {
  return (
    <View style={styles.notificationItem}>
      <View style={styles.notificationContent}>
        <Link
          href={{
            pathname: "/user/[id]",
            params: { id: notification.sender._id },
          }}
          asChild
        >
          <TouchableOpacity style={styles.avatarContainer}>
            <Image
              contentFit="cover"
              source={notification.sender.image}
              transition={200}
              style={styles.avatar}
            />
            <View style={styles.iconBadge}>
              {notification.type === "like" ? (
                <Ionicons name="heart" size={14} color={COLORS.primary} />
              ) : notification.type === "comment" ? (
                <Ionicons name="chatbubble" size={14} color="#3B82F6" />
              ) : (
                <Ionicons name="person-add" size={14} color="#8B5CF6" />
              )}
            </View>
          </TouchableOpacity>
        </Link>

        <View style={styles.notificationInfo}>
          <Link
            href={{
              pathname: "/user/[id]",
              params: { id: notification.sender._id },
            }}
            asChild
          >
            <TouchableOpacity>
              <Text style={styles.username}>
                {notification.sender.username}
              </Text>
            </TouchableOpacity>
          </Link>

          <Text style={styles.action}>
            {notification.type === "follow"
              ? "started following you"
              : notification.type === "like"
                ? "liked your post"
                : `commented: "${notification.comment}"`}
          </Text>

          <Text style={styles.timeAgo}>
            {formatDistanceToNow(notification._creationTime, {
              addSuffix: true,
            })}
          </Text>
        </View>
      </View>

      {notification.post && (
        <Image
          source={notification.post.imageUrl}
          style={styles.postImage}
          contentFit="cover"
          transition={200}
        />
      )}
    </View>
  );
}
