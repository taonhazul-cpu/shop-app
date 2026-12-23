import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRODUCTS = [
  { id: "1", name: "Áo Thun Cotton Basic", category: "Thời trang", price: "199.000 đ" },
  { id: "2", name: "Giày Sneaker Trắng", category: "Giày dép", price: "650.000 đ" },
  { id: "3", name: "Tai Nghe Bluetooth Pro", category: "Phụ kiện", price: "890.000 đ" },
  { id: "4", name: "Balo Laptop Chống Nước", category: "Túi xách", price: "420.000 đ" },
  { id: "5", name: "Đồng Hồ Thể Thao", category: "Phụ kiện", price: "1.250.000 đ" },
];

/**
 * Màn hình Trang chủ (HomeScreen).
 * Hiển thị danh sách các sản phẩm mẫu của cửa hàng bằng FlatList.
 *
 * @returns {JSX.Element} Giao diện danh sách sản phẩm.
 */
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Danh sách sản phẩm</Text>
      <FlatList
        data={PRODUCTS}
        // Trích xuất khóa duy nhất (id) cho từng sản phẩm
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        // Hàm render giao diện thẻ thông tin cho từng sản phẩm
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.name}>{item.name}</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        )}
      />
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
  listContent: {
    paddingBottom: 20,
    gap: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  category: {
    fontSize: 12,
    color: "#64748b",
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2563eb",
  },
});
