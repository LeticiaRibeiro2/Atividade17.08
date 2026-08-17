import Home from "./src/pages/Home";
import {StatusBar} from "react-native";

//Ele é quem descobre quais as áreas seguras do dispositivo
import { SafeAreaProvider } from "react-native-safe-area-context";
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
   <Home />
   </SafeAreaProvider>
  );
}

