import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const TabsLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          title: "home",
          tabBarBadgeStyle: { backgroundColor: "#DC2626", color: "#FFFFFF" },
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "profilePage",
          tabBarBadgeStyle: {
            backgroundColor: "rgba(255, 236, 26, 0.4)26",
            color: "#FFFFF",
          },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
