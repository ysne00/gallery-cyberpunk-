import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, grads } from '../theme';
import { Btn, Screen, s } from '../components/ui';

const FX = ['GLITCH', 'SCANLINES', 'CHROMA', 'NEON'];
export default function Filters() {
  const [fx, setFx] = useState('GLITCH');
  const [amt, setAmt] = useState(65);
  return (
    <Screen title="FILTERS" sub="CYBER FX">
      <View style={{ height: 320, overflow: 'hidden' }}>
        <LinearGradient colors={grads[0]} style={StyleSheet.absoluteFill} />
        {/* TODO: real effects (@shopify/react-native-skia). Placeholder overlay: */}
        <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: colors.cyan, opacity: amt / 250, left: amt / 10 }} />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {FX.map(f => <View key={f} style={{ width: '48%' }}><Btn label={f} filled={f === fx} onPress={() => setFx(f)} /></View>)}
      </View>
      <Text style={s.label}>INTENSITY // {amt}%</Text>
      <View style={s.row}><Btn label="-" color={colors.muted} onPress={() => setAmt(Math.max(0, amt - 10))} /><Btn label="+" onPress={() => setAmt(Math.min(100, amt + 10))} /></View>
      <Btn label="APPLY" filled />
    </Screen>
  );
}
