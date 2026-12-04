import { View, Text, FlatList, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { usePhotos } from '../hooks/usePhotos';
import { Bg, Btn, Glitch, PhotoTile, s } from '../components/ui';

export default function Gallery({ navigation }: any) {
  const { perm, request, assets } = usePhotos();
  const { width } = useWindowDimensions();
  const size = (width - 40 - 16) / 3;
  return (
    <SafeAreaView style={s.root}>
      <Bg />
      <View style={{ padding: 20 }}>
        <Glitch size={24}>NEON//VAULT</Glitch>
        <Text style={s.sub}>{perm?.granted ? `${assets.length} FILES // SYNCED` : 'LOCKED // NO ACCESS'}</Text>
      </View>
      {!perm?.granted ? (
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
          <Text style={[s.label, { textAlign: 'center', color: colors.magenta }]}>ACCESS REQUIRED</Text>
          <Btn label="GRANT ACCESS" filled onPress={() => request()} />
        </View>
      ) : (
        <FlatList data={assets} numColumns={3} keyExtractor={a => a.id}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }} columnWrapperStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <PhotoTile uri={item.uri} size={size}
              onPress={() => navigation.navigate('Viewer', { uri: item.uri, name: item.filename, w: item.width, h: item.height, t: item.creationTime })} />
          )} />
      )}
      <View style={[s.row, { padding: 12, borderTopWidth: 1, borderColor: colors.yellow }]}>
        <Btn label="ALBUMS" color={colors.cyan} onPress={() => navigation.navigate('Albums')} />
        <Btn label="SEARCH" color={colors.cyan} onPress={() => navigation.navigate('Search')} />
        <Btn label="VAULT" color={colors.magenta} onPress={() => navigation.navigate('Vault')} />
        <Btn label="SCAN" color={colors.yellow} onPress={() => navigation.navigate('Scan')} />
      </View>
    </SafeAreaView>
  );
}
