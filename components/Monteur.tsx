import { AppContext } from "@/context/AppContext";
import { useContext, useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import InputField from "./InputField";
import RowItem from "./RowItem";

const Monteur = () => {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(null);

  const ctx = useContext(AppContext);

  const searchData = (key: string) => {
    const searchKey = key.trim().toLowerCase();
    setSearch(key);

    

    if (!searchKey) {
      setFilteredData(ctx.data);
      return;
    }

    const result = ctx.data.filter((item) =>
      item.title.toLowerCase().includes(searchKey),
    );

    setFilteredData(result);
  };

  useEffect(() => {
    setFilteredData(ctx.data);
  }, []);

  return (
    <View>
      <InputField value={search} setValue={searchData} />
      <FlatList
        data={filteredData}
        numColumns={3}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => <RowItem item={item} />}
      />
    </View>
  );
};

export default Monteur;
