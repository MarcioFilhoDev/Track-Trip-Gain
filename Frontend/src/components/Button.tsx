import { Text, TouchableOpacity } from "react-native";

interface ButtonProps {
  text: string;
}

export default function Button({ text }: ButtonProps) {
  return (
    <TouchableOpacity
      className="h-14 items-center justify-center rounded-2xl bg-primary"
      activeOpacity={0.7}
    >
      <Text className="tracking-wider text-white font-bold text-lg">
        {text}
      </Text>
    </TouchableOpacity>
  );
}
