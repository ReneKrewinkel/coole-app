import { StyleSheet } from "react-native";

import { PRIMARY_BUTTON } from "@/resources/styles";

export const ButtonStyle = StyleSheet.create({
  View: {
    padding: 20,
    borderRadius: 12,
  },
  Primary: {
    ...PRIMARY_BUTTON,
  },
  Secondary: {
    backgroundColor: "#908b8b",
  },
});
