import { StyleSheet, Text, View, useColorScheme } from "react-native";

import { Colors } from "@/constants/theme";

export default function Index() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === "dark" ? Colors.dark : Colors.light;

  return (
    <View style={styles.container}>
      <Text style={{ color: colors.text }}>
        Edit src/app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
