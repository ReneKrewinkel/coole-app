import Monteur from "@/components/Monteur";
import { AppContext } from "@/context/AppContext";
import { useFetch } from "@/hooks/useFetch";
import { useState } from "react";
import { View } from "react-native";

export default function Index() {
  const [color, setColor] = useState("#FFF");

  const [isLoaded, data, error] = useFetch(
    "https://api.dev-master.ninja/reactjs/slow",
  );

  return (
    <AppContext.Provider value={{ data, color, setColor }}>
      <View style={{ backgroundColor: color }}>
        <Monteur />
      </View>
    </AppContext.Provider>
  );
}
