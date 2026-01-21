import { Text, View } from "react-native";
import { style } from "./Style";

import { useState } from "react";

import { Button, ButtonBar } from "@/components";
import { useFetch } from "@/hooks/useFetch";

export default function Index() {
  const [showButtonBar, setShowButtonBar] = useState(false);

  const [isLoaded, data, error] = useFetch(
    "https://api.dev-master.ninja/reactjs/slow",
  );

  const saveData = () => {
    setShowButtonBar(true);
  };

  const deleteData = () => {
    setShowButtonBar(false);
  };

  return (
    <View style={style.View}>
      {isLoaded && <Text>{JSON.stringify(data, null, 2)}</Text>}
      {!isLoaded && <Text>Spinner</Text>}
      <ButtonBar>
        <Button
          text="Uren insturen"
          type={"primary"}
          description={3}
          action={() => {}}
        />

        <Button text="Annuleren" action={deleteData} type={"secondary"} />
      </ButtonBar>

      {showButtonBar && (
        <ButtonBar>
          <Button
            text="Delete uren registratie"
            type={"primary"}
            description={3}
            action={saveData}
          />

          <Button text="Annuleren" action={deleteData} type={"secondary"} />
        </ButtonBar>
      )}
    </View>
  );
}
