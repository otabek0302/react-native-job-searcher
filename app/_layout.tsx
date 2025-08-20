import Header from "@/components/layout/header";
import Provider from "@/providers/provider-app";
import { Stack } from "expo-router";

import "../global.css";

export default function RootLayout() {
  return (
    <Provider>
      <Header />
      <Stack screenOptions={{ headerShown: false }} />
    </Provider>
  );
}
