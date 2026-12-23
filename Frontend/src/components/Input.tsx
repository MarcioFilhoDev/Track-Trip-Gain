import React from "react";
import { Text, TextInput, View } from "react-native";

interface InputProps extends React.ComponentProps<typeof TextInput> {
  label?: string;
  placeholder: string;
}

export default function Input({ placeholder, label, ...props }: InputProps) {
  return (
    <View>
      {label && (
        <Text className="mb-2 text-sm font-semibold text-ink">{label}</Text>
      )}
      <TextInput
        {...props}
        className="h-14 rounded-2xl border border-line focus:border-2 bg-surface px-4 text-base text-ink"
        placeholder={placeholder}
        placeholderTextColor="#9AA59E"
      />
    </View>
  );
}
