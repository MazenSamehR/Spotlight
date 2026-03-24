import Loader from "@/components/Loader";
import Notification from "@/components/Notification";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { styles } from "@/styles/notifications.style";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import React from "react";
import { FlatList, Text, View } from "react-native";

export default function Notifications() {
  const notification = useQuery(api.notifications.getNotifications);
  if (!notification) return <Loader />;
  if (notification.length === 0) return <NoNotificationsFound />;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <FlatList
        data={notification}
        renderItem={({ item }) => <Notification notification={item} />}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const NoNotificationsFound = () => (
  <View style={[styles.container, styles.centered]}>
    <Ionicons name="notifications-outline" size={48} color={COLORS.primary} />
    <Text style={{ color: COLORS.white, fontSize: 20 }}>
      No notifications yet
    </Text>
  </View>
);
