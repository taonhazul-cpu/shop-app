import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const CART_ITEMS = [
  // { id: "1", name: "Áo Thun Cotton Basic", quantity: 2, price: "199.000 đ" },
  // { id: "2", name: "Tai Nghe Bluetooth Pro", quantity: 1, price: "890.000 đ" },
  // { id: "3", name: "Balo Laptop Chống Nước", quantity: 1, price: "420.000 đ" },
];

/**
 * Màn hình Giỏ hàng (CartScreen).
 * Hiển thị danh sách các sản phẩm hiện có trong giỏ hàng bằng FlatList.
 *
 * @returns {JSX.Element} Giao diện danh sách giỏ hàng.
 */
export default function CartScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.title}>Danh sách giỏ hàng</Text>
      <FlatList
        data={CART_ITEMS}
        // Trích xuất khóa duy nhất (id) cho từng phần tử trong danh sách
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        // Hàm render giao diện thẻ sản phẩm cho từng mục trong giỏ hàng
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.quantity}>Số lượng: {item.quantity}</Text>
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
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 4,
  },
  quantity: {
    fontSize: 13,
    color: "#64748b",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16a34a",
  },
});
