import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors, fonts } from '../theme';
import { Screen, s } from '../components/ui';

const KEYS = ['1','2','3','4','5','6','7','8','9','BIO','0','DEL'];
const PIN = '2077'; // TODO: hashed PIN in expo-secure-store, biometrics via expo-local-authentication
export default function Vault() {
  const [code, setCode] = useState('');
  const press = (k: string) => setCode(k === 'DEL' ? code.slice(0, -1) : k === 'BIO' || code.length >= 4 ? code : code + k);
  const ok = code === PIN;
  return (
    <Screen title="VAULT" sub="ENCRYPTED // LOCKED">
      <Text style={[s.label, { color: ok ? colors.cyan : colors.magenta, textAlign: 'center', letterSpacing: 4 }]}>{ok ? 'ACCESS GRANTED' : 'ENTER ACCESS CODE'}</Text>
      <View style={{ flexDirection: 'row', gap: 16, justifyContent: 'center', marginVertical: 12 }}>
        {[0,1,2,3].map(i => <View key={i} style={{ width: 16, height: 16, borderWidth: 1, borderColor: colors.yellow, backgroundColor: i < code.length ? colors.yellow : 'transparent' }} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {KEYS.map(k => (
          <Pressable key={k} onPress={() => press(k)} style={{ width: '31%', height: 64, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: colors.cyan, fontFamily: fonts.display, fontSize: 20 }}>{k}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
