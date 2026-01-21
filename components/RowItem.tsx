import { AppContext } from "@/context/AppContext";
import { useContext } from "react";
import { Image, Text, TouchableOpacity } from "react-native";

const RowItem = ({ item }) => {
  const ctx = useContext(AppContext);

  return (
    <TouchableOpacity
      onPress={() => ctx.setColor("#F0F")}
      style={{
        padding: 10,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: "center",
        borderWidth: 1,
      }}
    >
      <Text style={{ fontSize: 20 }}>{item.title}</Text>
      <Text>{item.date}</Text>
      <Image
        source={{ uri: item.img }}
        style={{ width: 100, height: 100, resizeMode: "cover" }}
      />
    </TouchableOpacity>
  );
};

export default RowItem;
