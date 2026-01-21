import { Text, TouchableHighlight } from "react-native";

import { ButtonStyle } from "./Button.style";
import type { arg } from "./Button.type";

const Button = ({ text, description, action, type }: arg) => {
  const __handleClick = () => {
    action();
  };

  return (
    <TouchableHighlight
      underlayColor="#00F"
      onPress={__handleClick}
      style={[
        ButtonStyle.View,
        type === "primary" ? ButtonStyle.Primary : ButtonStyle.Secondary,
      ]}
    >
      <Text>{text}</Text>
    </TouchableHighlight>
  );
};

export default Button;
