import { ReactNode } from 'react';
import { Pressable, Text, View, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, grads } from '../theme';

export const Btn = ({ label, color = colors.yellow, filled, onPress, flex = 1 }:
  { label: string; color?: string; filled?: boolean; onPress?: () => void; flex?: number }) => (
  <Pressable onPress={onPress} style={[s.btn, { flex, borderColor: color, backgroundColor: filled ? color : 'transparent' }]}>
    <Text style={[s.btnT, { color: filled ? colors.bg : color }]}>{label}</Text>
  </Pressable>
);

export const Tile = ({ g, h, caption, onPress }: { g: number; h: number; caption: string; onPress?: () => void }) => (
  <Pressable onPress={onPress} style={{ flex: 1, height: h, borderWidth: 1, borderColor: colors.line }}>
    <LinearGradient colors={grads[g]} style={StyleSheet.absoluteFill} />
    <Text style={s.cap}>{caption}</Text>
  </Pressable>
);

export const Screen = ({ title, sub, children }: { title: string; sub: string; children: ReactNode }) => {
  const nav = useNavigation();
  return (
    <SafeAreaView style={s.root}>
      <View style={s.head}>
        <Pressable accessibilityLabel="Back" onPress={() => nav.goBack()} style={s.back}><Text style={{ color: colors.yellow, fontSize: 20 }}>{'<'}</Text></Pressable>
        <View><Text style={s.title}>{title}</Text><Text style={s.sub}>{sub}</Text></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>{children}</ScrollView>
    </SafeAreaView>
  );
};

export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingTop: 8 },
  back: { width: 44, height: 44, borderWidth: 1, borderColor: colors.yellow, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.display, fontSize: 18, color: colors.yellow, letterSpacing: 2 },
  sub: { fontFamily: fonts.body, fontSize: 13, color: colors.cyan, letterSpacing: 3 },
  btn: { height: 48, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  btnT: { fontFamily: fonts.body, fontSize: 15, letterSpacing: 2 },
  cap: { position: 'absolute', left: 8, bottom: 8, color: colors.yellow, backgroundColor: '#0a0a0fcc', fontFamily: fonts.body, fontSize: 12, paddingHorizontal: 6, paddingVertical: 3 },
  label: { fontFamily: fonts.body, fontSize: 13, color: colors.cyan, letterSpacing: 3 },
  row: { flexDirection: 'row', gap: 12 },
});
