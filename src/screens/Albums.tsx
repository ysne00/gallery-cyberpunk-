import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, grads } from '../theme';
import { albums } from '../data/mock';
import { Screen } from '../components/ui';

export default function Albums() {
  return (
    <Screen title="ALBUMS" sub="AUTO-SORTED">
      {albums.map(a => (
        <View key={a.name} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', backgroundColor: colors.panel, borderLeftWidth: 3, borderColor: colors.cyan, padding: 12 }}>
          <LinearGradient colors={grads[a.g]} style={{ width: 76, height: 76 }} />
          <View>
            <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 15 }}>{a.name}</Text>
            <Text style={{ color: colors.cyan, fontFamily: fonts.body, fontSize: 13, letterSpacing: 2, marginTop: 6 }}>{a.meta}</Text>
          </View>
        </View>
      ))}
    </Screen>
  );
}
