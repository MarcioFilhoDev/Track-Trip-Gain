import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteArrowRight } from "lucide-react-native";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { Image } from "expo-image";
import { Link } from "expo-router";

export default function Login() {
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full flex-1 justify-center self-center px-6 py-10 md:max-w-md">
          <View className="mb-10 flex-row items-center">
            <View className="mr-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary">
              <Text className="text-base font-extrabold tracking-wider text-white">
                <RouteArrowRight size={24} color={"#fff"} />
              </Text>
            </View>
            <View>
              <Text className="text-lg font-bold tracking-[2px] text-muted -mb-1">
                TRACK
              </Text>
              <Text className="text-lg font-bold tracking-wide text-ink">
                TRIP GAIN
              </Text>
            </View>
          </View>

          <View className="mb-8">
            <Text className="mb-2 text-3xl font-bold leading-10 text-ink">
              Bom ter você de volta.
            </Text>
            <Text className="text-base leading-6 text-muted w-11/12">
              Entre para acompanhar seus ganhos e ter o controle sobre cada
              viagem.
            </Text>
          </View>

          <View className="fle flex-col gap-4">
            <Input
              placeholder="seu@email.com / telefone"
              label="E-mail ou telefone"
            />

            <Input
              placeholder="digite sua senha"
              label="Senha"
              secureTextEntry
            />

            <Button text="Entrar" />
          </View>

          <View className="my-6 flex-row items-center">
            <View className="h-px flex-1 bg-line" />
            <Text className="mx-4 text-xs font-medium text-muted">
              OU CONTINUE COM
            </Text>
            <View className="h-px flex-1 bg-line" />
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            className="h-14 flex-row gap-3 items-center justify-center rounded-2xl border border-line bg-surface"
          >
            <Image
              source={
                "https://developers.google.com/static/identity/images/g-logo.png"
              }
              style={{ width: 24, height: 24 }}
              contentFit="contain"
            />
            <Text className="text-lg font-semibold text-ink">
              Entrar com Google
            </Text>
          </TouchableOpacity>

          <View className="mt-8 flex-row justify-center">
            <Text className="text-sm text-muted">
              Ainda não tem uma conta?{" "}
            </Text>
            <Link href="/(auth)/signup">
              <Text className="text-sm font-bold text-primary">
                Cadastre-se
              </Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
