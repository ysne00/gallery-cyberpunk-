import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Sharing from 'expo-sharing';
import { colors } from '../theme';
import { Btn, s } from '../components/ui';

export default function Viewer({ route, navigation }: any) {
  const p = route.params;
  const date = new Date(p.t).toISOString().slice(0, 16).replace('T', ' ');
  return (
    <View style={[s.root, { backgroundColor: '#000' }]}>
      <Image source={{ uri: p.uri }} style={StyleSheet.absoluteFill} resizeMode="contain" />
      <LinearGradient colors={['#0a0a0fcc', '#0a0a0f00', '#0a0a0f00', '#0a0a0fee']} locations={[0, 0.2, 0.6, 1]} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <SafeAreaView style={{ flex: 1, justifyContent: 'space-between', padding: 20 }}>
        <View>
          <Text style={[s.title, { fontSize: 14 }]}>{p.name}</Text>
          <Text style={s.label}>{p.w}x{p.h} // {date}</Text>
        </View>
        <View style={{ gap: 10 }}>
          <View style={s.row}>
            <Btn label="FILTER" filled onPress={() => navigation.navigate('Filters', { uri: p.uri })} />
            <Btn label="BRAINDANCE" color={colors.cyan} onPress={() => navigation.navigate('Braindance')} />
          </View>
          <View style={s.row}>
            <Btn label="VAULT" color={colors.magenta} onPress={() => navigation.navigate('Vault')} />
            <Btn label="SHARE" color={colors.cyan} onPress={() => Sharing.shareAsync(p.uri)} />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
