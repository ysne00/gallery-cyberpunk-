import { View, Text } from 'react-native';
import { colors, fonts } from '../theme';
import { usePhotos } from '../hooks/usePhotos';
import { CutBox, Screen } from '../components/ui';

const Stat = ({ l, v, c }: { l: string; v: string | number; c: string }) => (
  <CutBox color={c} fill={colors.panel} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16 }}>
    <Text style={{ color: colors.text, fontFamily: fonts.body, fontSize: 16 }}>{l}</Text>
    <Text style={{ color: c, fontFamily: fonts.body, fontSize: 16 }}>{v}</Text>
  </CutBox>
);
export default function Scan() {
  const { assets } = usePhotos(2000);
  const seen = new Map<string, number>();
  assets.forEach(a => { const k = `${a.width}x${a.height}-${Math.round(a.creationTime / 1000)}`; seen.set(k, (seen.get(k) ?? 0) + 1); });
  const dup = [...seen.values()].reduce((n, c) => n + (c > 1 ? c - 1 : 0), 0);
  // TODO: blur detection + delete (ML.deleteAssetsAsync)
  return (
    <Screen title="SYSTEM SCAN" sub="LIBRARY REPORT">
      <View style={{ alignItems: 'center', paddingVertical: 20 }}>
        <Text style={{ color: colors.yellow, fontFamily: fonts.display, fontSize: 56 }}>{assets.length}</Text>
        <Text style={{ color: colors.cyan, fontFamily: fonts.body, letterSpacing: 4 }}>PHOTOS INDEXED</Text>
      </View>
      <Stat l="POSSIBLE DUPLICATES" v={dup} c={colors.magenta} />
    </Screen>
  );
}
