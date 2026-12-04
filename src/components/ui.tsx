import { ReactNode, useState } from 'react';
import { Pressable, Text, View, ScrollView, StyleSheet, Image, ViewStyle } from 'react-native';
import Svg, { Polygon, Pattern, Rect } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';

export const CutBox = ({ children, color = colors.line, fill = 'transparent', cut = 12, style }:
  { children?: ReactNode; color?: string; fill?: string; cut?: number; style?: ViewStyle }) => {
  const [z, setZ] = useState({ w: 0, h: 0 });
  const { w, h } = z;
  const pts = `1,1 ${w - cut},1 ${w - 1},${cut} ${w - 1},${h - 1} ${cut},${h - 1} 1,${h - cut}`;
  return (
    <View style={style} onLayout={e => setZ({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {w > 0 && <Svg width={w} height={h} style={StyleSheet.absoluteFill}><Polygon points={pts} fill={fill} stroke={color} strokeWidth={1.5} /></Svg>}
      {children}
    </View>
  );
};

export const Lines = ({ color = '#000', opacity = 1 }: { color?: string; opacity?: number }) => (
  <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
    <Pattern id="l" width={4} height={4} patternUnits="userSpaceOnUse"><Rect width={4} height={1.5} fill={color} /></Pattern>
    <Rect width="100%" height="100%" fill="url(#l)" opacity={opacity} />
  </Svg>
);
export const Bg = () => <View pointerEvents="none" style={StyleSheet.absoluteFill}><Lines color={colors.cyan} opacity={0.06} /></View>;

export const Glitch = ({ children, size = 18 }: { children: string; size?: number }) => (
  <View>
    <Text style={[s.title, { fontSize: size, position: 'absolute', left: -2, color: colors.cyan, opacity: 0.7 }]}>{children}</Text>
    <Text style={[s.title, { fontSize: size, position: 'absolute', left: 2, color: colors.magenta, opacity: 0.7 }]}>{children}</Text>
    <Text style={[s.title, { fontSize: size }]}>{children}</Text>
  </View>
);

export const Btn = ({ label, color = colors.yellow, filled, onPress, flex = 1 }:
  { label: string; color?: string; filled?: boolean; onPress?: () => void; flex?: number }) => (
  <Pressable onPress={onPress} style={({ pressed }) => ({ flex, opacity: pressed ? 0.55 : 1 })}>
    <CutBox color={color} fill={filled ? color : colors.bg} style={s.btn}>
      <Text style={[s.btnT, { color: filled ? colors.bg : color }]}>{label}</Text>
    </CutBox>
  </Pressable>
);

export const PhotoTile = ({ uri, size, onPress }: { uri: string; size: number; onPress?: () => void }) => (
  <Pressable onPress={onPress} style={({ pressed }) => ({ width: size, height: size, opacity: pressed ? 0.55 : 1 })}>
    <CutBox color={colors.cyan} cut={14} style={{ flex: 1, padding: 3 }}>
      <Image source={{ uri }} style={{ flex: 1 }} />
    </CutBox>
  </Pressable>
);

export const Screen = ({ title, sub, children }: { title: string; sub: string; children: ReactNode }) => {
  const nav = useNavigation();
  return (
    <SafeAreaView style={s.root}>
      <Bg />
      <View style={s.head}>
        <Pressable accessibilityLabel="Back" onPress={() => nav.goBack()} style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
          <CutBox color={colors.yellow} cut={10} style={s.back}><Text style={{ color: colors.yellow, fontSize: 20 }}>{'<'}</Text></CutBox>
        </Pressable>
        <View><Glitch>{title}</Glitch><Text style={s.sub}>{sub}</Text></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>{children}</ScrollView>
    </SafeAreaView>
  );
};

export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingTop: 8 },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.display, fontSize: 18, color: colors.yellow, letterSpacing: 2 },
  sub: { fontFamily: fonts.body, fontSize: 13, color: colors.cyan, letterSpacing: 3 },
  btn: { height: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  btnT: { fontFamily: fonts.body, fontSize: 14, letterSpacing: 1 },
  label: { fontFamily: fonts.body, fontSize: 13, color: colors.cyan, letterSpacing: 3 },
  row: { flexDirection: 'row', gap: 10 },
});
