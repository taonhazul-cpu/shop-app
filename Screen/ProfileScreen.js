import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const USER_PROFILE = {
  fullName: "Nguyễn Văn An",
  email: "nguyenvanan@example.com",
  phone: "0901 234 567",
  address: "123 Đường Nguyễn Huệ, Quận 1, TP. HCM",
  membership: "Thành viên Vàng",
};

/**
 * Màn hình Thông tin cá nhân (ProfileScreen).
 * Hiển thị ảnh đại diện, họ tên, hạng thành viên và các thông tin liên hệ của người dùng.
 *
 * @returns {JSX.Element} Giao diện trang hồ sơ cá nhân.
 */
export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Thông tin cá nhân</Text>

      <View style={styles.headerCard}>
        <Ionicons name="person-circle" size={72} color="#2563eb" />
        <Text style={styles.fullName}>{USER_PROFILE.fullName}</Text>
        <Text style={styles.membership}>{USER_PROFILE.membership}</Text>
      </View>

      <View style={styles.detailCard}>
        <View style={styles.row}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{USER_PROFILE.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Số điện thoại</Text>
          <Text style={styles.value}>{USER_PROFILE.phone}</Text>
        </View>
        <View style={[styles.row, styles.lastRow]}>
          <Text style={styles.label}>Địa chỉ</Text>
          <Text style={styles.value}>{USER_PROFILE.address}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e293b",
    marginVertical: 16,
  },
  headerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  fullName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 8,
  },
  membership: {
    fontSize: 13,
    fontWeight: "600",
    color: "#d97706",
    marginTop: 4,
  },
  detailCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  row: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 12,
    color: "#64748b",
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    fontWeight: "500",
    color: "#0f172a",
  },
});
