import { TextInput, View } from "react-native";

const InputField = ({ value, setValue }) => {
  return (
    <View style={{ padding: 10 }}>
      <TextInput
        value={value}
        style={{ fontSize: 20 }}
        onChangeText={(e) => setValue(e)}
      />
    </View>
  );
};

export default InputField;
