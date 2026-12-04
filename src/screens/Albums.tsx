import { useEffect, useState } from 'react';
import { View, Text, Image } from 'react-native';
import * as ML from 'expo-media-library';
import { colors, fonts } from '../theme';
import { CutBox, Screen } from '../components/ui';

export default function Albums() {
  const [list, setList] = useState<{ title: string; count: number; uri?: string }[]>([]);
  useEffect(() => {
    (async () => {
      const albums = await ML.getAlbumsAsync();
      const out = await Promise.all(albums.map(async a => {
        const r = await ML.getAssetsAsync({ album: a, first: 1, mediaType: 'photo' });
        return { title: a.title, count: a.assetCount, uri: r.assets[0]?.uri };
      }));
      setList(out.filter(x => x.uri));
    })();
  }, []);
  return (
    <Screen title="ALBUMS" sub="DEVICE FOLDERS">
      {list.map(a => (
        <CutBox key={a.title} color={colors.cyan} fill={colors.panel} cut={14} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', padding: 12 }}>
          <Image source={{ uri: a.uri }} style={{ width: 76, height: 76 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 14 }} numberOfLines={1}>{a.title.toUpperCase()}</Text>
            <Text style={{ color: colors.cyan, fontFamily: fonts.body, fontSize: 13, letterSpacing: 2, marginTop: 6 }}>{a.count} FILES</Text>
          </View>
        </CutBox>
      ))}
    </Screen>
  );
}
