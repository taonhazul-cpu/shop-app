import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CartScreen, { CART_ITEMS } from "./Screen/CartScreen";
import HomeScreen from "./Screen/HomeScreen";
import ProfileScreen from "./Screen/ProfileScreen";
import { Text } from "react-native";

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  TrangChu: ["home", "home-outline"],
  GioHang: ["cart", "cart-outline"],
  CaNhan: ["person", "person-outline"],
};

const totalCartItems = CART_ITEMS.reduce((sum, item) => sum + item.quantity, 0)

/**
 * Component gốc của ứng dụng (App).
 * Thiết lập SafeAreaProvider, NavigationContainer và thanh điều hướng Bottom Tabs
 * gồm 3 màn hình: Trang Chủ, Giỏ Hàng và Cá Nhân.
 *
 * @returns {JSX.Element} Cây giao diện chính của ứng dụng.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          // Cấu hình giao diện chung và biểu tượng cho từng tab dựa theo route hiện tại
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: "#eb25caff",
            tabBarInactiveTintColor: "#64748b",
            // Hàm trả về icon tương ứng với trạng thái đang chọn (focused) của tab
            tabBarIcon: ({ focused, color, size }) => {
              const [activeIcon, inactiveIcon] = TAB_ICONS[route.name] ?? [
                "ellipse",
                "ellipse-outline",
              ];
              return (
                <Ionicons
                  name={focused ? activeIcon : inactiveIcon}
                  size={size}
                  color={color}
                />
              );
            },
          })}
        >
          <Tab.Screen
            name="TrangChu"
            component={HomeScreen}
            options={{
              title: "Trang Chủ",
              tabBarActiveTintColor: "#3decdeff",

            }}
          />
          <Tab.Screen
            name="GioHang"
            component={CartScreen}
            options={{
              // title: "Giỏ Hàng",
              // // Tính tổng số lượng sản phẩm trong giỏ để hiển thị huy hiệu (badge) trên tab
              // tabBarBadge: CART_ITEMS.reduce((sum, item) => sum + item.quantity, 0) || undefined,
              // tabBarActiveTintColor: "#f178c9ff",
              // tabBarBadgeStyle: {
              //   backgroundColor: "#eb36d3ff",
              //   color: "white",

              tabBarLabel: ({ color }) => (
                <Text style={{ fontSize: 10, fontWeight: "500", color }}>
                  Giỏ Hàng{" "}
                  {totalCartItems > 0 && (
                    <Text style={{ color: "#dc2626", fontWeight: "700" }}>
                      ({totalCartItems})
                    </Text>
                  )}
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="CaNhan"
            component={ProfileScreen}
            options={{
              title: "Cá Nhân",
              tabBarActiveTintColor: "#ff1313ff",

            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
