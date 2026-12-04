import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Orbitron_800ExtraBold } from '@expo-google-fonts/orbitron';
import { Rajdhani_600SemiBold } from '@expo-google-fonts/rajdhani';
import Nav from './src/navigation';

export default function App() {
  const [ok] = useFonts({ Orbitron_800ExtraBold, Rajdhani_600SemiBold });
  if (!ok) return null;
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Nav />
    </NavigationContainer>
  );
}
