import { View } from "react-native";

const ButtonBar = ({ children }) => {
  return (
    <View
      style={{
        padding: 10,
        display: "flex",
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "hotpink",
      }}
    >
      {children}
    </View>
  );
};

export default ButtonBar;
