import { Redirect } from "expo-router";

export default function Index() {
  const signed = false;

  if (signed) {
    return <Redirect href={"/(app)/profile"} />;
  }

  return <Redirect href={"/(auth)/login"} />;
}
