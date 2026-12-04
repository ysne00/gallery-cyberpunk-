import { useState } from 'react';
import { TextInput, View, useWindowDimensions } from 'react-native';
import { colors, fonts } from '../theme';
import { usePhotos } from '../hooks/usePhotos';
import { PhotoTile, Screen } from '../components/ui';

export default function Search({ navigation }: any) {
  const { assets } = usePhotos(1000);
  const [q, setQ] = useState('');
  const { width } = useWindowDimensions();
  const size = (width - 40 - 16) / 3;
  const date = (t: number) => new Date(t).toISOString().slice(0, 10);
  const res = assets.filter(a => !q || a.filename.toLowerCase().includes(q.toLowerCase()) || date(a.creationTime).includes(q)).slice(0, 60);
  // TODO: AI search (embeddings / vision API). For now: filename or date (e.g. 2026-12).
  return (
    <Screen title="SEARCH" sub="NAME OR DATE // 2026-12">
      <TextInput value={q} onChangeText={setQ} placeholder="search..." placeholderTextColor={colors.muted}
        style={{ height: 52, borderWidth: 1, borderColor: colors.cyan, color: colors.cyan, fontFamily: fonts.body, fontSize: 18, paddingHorizontal: 14 }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {res.map(a => <PhotoTile key={a.id} uri={a.uri} size={size} onPress={() => navigation.navigate('Viewer', { uri: a.uri, name: a.filename, w: a.width, h: a.height, t: a.creationTime })} />)}
      </View>
    </Screen>
  );
}
