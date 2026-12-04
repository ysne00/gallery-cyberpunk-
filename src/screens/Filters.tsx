import { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { Btn, Lines, Screen, s } from '../components/ui';

const FX = ['GLITCH', 'SCANLINES', 'CHROMA', 'NEON'];
const tint = (c: string, o: number) => <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: c, opacity: o }} />;
export default function Filters({ route }: any) {
  const uri = route.params?.uri;
  const [fx, setFx] = useState('GLITCH');
  const [amt, setAmt] = useState(60);
  const o = amt / 100;
  const ghost = <Image source={{ uri }} resizeMode="contain" style={[StyleSheet.absoluteFill, { opacity: 0.45 * o, transform: [{ translateX: 14 * o }] }]} />;
  return (
    <Screen title="FILTERS" sub="CYBER FX // PREVIEW">
      <View style={{ height: 380, backgroundColor: '#000', overflow: 'hidden' }}>
        <Image source={{ uri }} resizeMode="contain" style={StyleSheet.absoluteFill} />
        {(fx === 'GLITCH' || fx === 'CHROMA') && ghost}
        {fx === 'GLITCH' && tint(colors.magenta, 0.2 * o)}
        {fx === 'CHROMA' && tint(colors.cyan, 0.25 * o)}
        {fx === 'NEON' && <>{tint(colors.magenta, 0.3 * o)}{tint(colors.cyan, 0.15 * o)}</>}
        {fx === 'SCANLINES' && <Lines opacity={o} />}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {FX.map(f => <View key={f} style={{ width: '48%' }}><Btn label={f} filled={f === fx} onPress={() => setFx(f)} /></View>)}
      </View>
      <Text style={s.label}>INTENSITY // {amt}%</Text>
      <View style={s.row}>
        <Btn label="-" color={colors.muted} onPress={() => setAmt(Math.max(0, amt - 10))} />
        <Btn label="+" onPress={() => setAmt(Math.min(100, amt + 10))} />
      </View>
    </Screen>
  );
}
