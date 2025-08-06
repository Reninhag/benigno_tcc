import React, { useCallback } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_700Bold,
} from "@expo-google-fonts/montserrat";
import {
  Merriweather_400Regular,
  Merriweather_700Bold,
} from "@expo-google-fonts/merriweather";
import { View } from "react-native";
import * as SplashScreen from "expo-splash-screen";

import Introducao from "./screens/Introducao";
import PExplicacao from "./screens/PExplicacao";
import SExplicacao from "./screens/SExplicacao";
import Login from "./screens/Login";
import Cadastro from "./screens/Cadastro";
import TabRoutes from './routes/TabRoutes';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_700Bold,
    Merriweather_400Regular,
    Merriweather_700Bold,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View onLayout={onLayoutRootView} style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Introducao" component={Introducao} options={{animation: "slide_from_right"}}/>
          <Stack.Screen name="PExplicacao" component={PExplicacao} options={{animation: "slide_from_right"}}/>
          <Stack.Screen name="SExplicacao" component={SExplicacao} options={{animation: "slide_from_right"}}/>
          <Stack.Screen name="Login" component={Login} options={{animation: "slide_from_right"}}/>
          <Stack.Screen name="Cadastro" component={Cadastro} options={{animation: "slide_from_right"}}/>
          <Stack.Screen name="Home" component={TabRoutes} options={{animation: "slide_from_bottom"}}/>
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}
