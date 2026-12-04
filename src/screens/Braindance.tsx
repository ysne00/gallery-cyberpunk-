import { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, grads } from '../theme';
import { Btn, Screen, s } from '../components/ui';

export default function Braindance() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setI(x => (x + 1) % grads.length), 2500);
    return () => clearInterval(t);
  }, [play]);
  return (
    <Screen title="BRAINDANCE" sub="SLIDESHOW // PLAYING">
      <View style={{ height: 460 }}><LinearGradient colors={grads[i]} style={StyleSheet.absoluteFill} /></View>
      <View style={s.row}>{grads.map((g, k) => <View key={k} style={{ flex: 1, height: 48, borderWidth: k === i ? 1 : 0, borderColor: colors.yellow }}><LinearGradient colors={g} style={StyleSheet.absoluteFill} /></View>)}</View>
      <Btn label={play ? 'PAUSE' : 'PLAY'} color={colors.magenta} filled onPress={() => setPlay(!play)} />
      {/* TODO: music + beat sync (expo-audio) */}
    </Screen>
  );
}
