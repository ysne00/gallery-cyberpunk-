import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { colors, fonts } from '../theme';
import { photos } from '../data/mock';
import { Screen, Tile } from '../components/ui';

export default function Search() {
  const [q, setQ] = useState('red car at night');
  // TODO: on-device embeddings / vision API -> rank photos by similarity to q
  const res = photos.slice(0, 4);
  return (
    <Screen title="AI SEARCH" sub="NEURAL INDEX">
      <TextInput value={q} onChangeText={setQ} placeholderTextColor={colors.muted}
        style={{ height: 52, borderWidth: 1, borderColor: colors.cyan, color: colors.cyan, fontFamily: fonts.body, fontSize: 18, paddingHorizontal: 14 }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {res.map((p, i) => <View key={p.id} style={{ width: '47%' }}><Tile g={p.g} h={170} caption={`MATCH ${97 - i * 7}%`} /></View>)}
      </View>
    </Screen>
  );
}
