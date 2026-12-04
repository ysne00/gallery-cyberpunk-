import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, grads } from '../theme';
import { Btn, s } from '../components/ui';

export default function Viewer({ route, navigation }: any) {
  const p = route.params ?? { id: 'IMG_0412', g: 1 };
  return (
    <View style={s.root}>
      <LinearGradient colors={grads[p.g]} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={['#0a0a0f', '#0a0a0f00', '#0a0a0f00', '#0a0a0f']} locations={[0, 0.25, 0.55, 1]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1, justifyContent: 'space-between', padding: 20 }}>
        <Text style={[s.title, { textAlign: 'center' }]}>{p.id}</Text>
        <View style={{ height: 300, borderWidth: 1, borderStyle: 'dashed', borderColor: '#00F0FF66', padding: 12 }}>
          <Text style={s.label}>LAT 34.05N{'\n'}LON 118.24W{'\n'}ISO 800 // f1.8 // 1/60s</Text>
        </View>
        <View style={{ gap: 12 }}>
          <Text style={[s.label, { color: colors.magenta }]}>META // 4032x3024 // 3.8MB</Text>
          <View style={s.row}>
            <Btn label="FILTER" filled onPress={() => navigation.navigate('Filters')} />
            <Btn label="VAULT" color={colors.magenta} onPress={() => navigation.navigate('Vault')} />
            <Btn label="BD" color={colors.cyan} onPress={() => navigation.navigate('Braindance')} />
          </View>
          <Btn label="SHARE" color={colors.cyan} onPress={() => navigation.navigate('Share')} />
        </View>
      </SafeAreaView>
    </View>
  );
}
