import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { photos } from '../data/mock';
import { Tile, Btn, s } from '../components/ui';

export default function Gallery({ navigation }: any) {
  const cols = [photos.filter((_, i) => i % 2 === 0), photos.filter((_, i) => i % 2 === 1)];
  return (
    <SafeAreaView style={s.root}>
      <View style={{ padding: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <Text style={[s.title, { fontSize: 24 }]}>NEON//VAULT</Text>
          <Text style={s.sub}>{photos.length} FILES // SYNCED</Text>
        </View>
        <Pressable accessibilityLabel="Search" onPress={() => navigation.navigate('Search')} style={[s.back, { borderColor: colors.cyan }]}>
          <Text style={{ color: colors.cyan }}>?</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ flexDirection: 'row', gap: 12, paddingHorizontal: 20 }}>
        {cols.map((c, i) => (
          <View key={i} style={{ flex: 1, gap: 12 }}>
            {c.map(p => <Tile key={p.id} g={p.g} h={p.h} caption={`${p.id} // ${p.date}`} onPress={() => navigation.navigate('Viewer', p)} />)}
          </View>
        ))}
      </ScrollView>
      <View style={[s.row, { padding: 12, borderTopWidth: 1, borderColor: colors.yellow }]}>
        <Btn label="ALBUMS" color={colors.muted} onPress={() => navigation.navigate('Albums')} />
        <Btn label="VAULT" color={colors.magenta} onPress={() => navigation.navigate('Vault')} />
        <Btn label="SYNC" color={colors.muted} onPress={() => navigation.navigate('Scan')} />
      </View>
    </SafeAreaView>
  );
}
