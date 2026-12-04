import { useState } from 'react';
import { View, Text } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors, fonts } from '../theme';
import { Btn, Screen, s } from '../components/ui';

const cells = Array.from({ length: 169 }, (_, i) => (i * 7 + (i >> 3) * 5) % 3 === 0);
export default function Share() {
  const [ttl, setTtl] = useState('24H');
  // TODO: real signed link + QR (react-native-qrcode-svg), server-side expiry
  return (
    <Screen title="SHARE" sub="TEMP LINK // QR">
      <View style={{ alignItems: 'center' }}>
        <Svg width={220} height={220} viewBox="0 0 182 182" style={{ backgroundColor: colors.yellow }}>
          {cells.map((on, i) => on ? <Rect key={i} x={(i % 13) * 14} y={Math.floor(i / 13) * 14} width={14} height={14} fill={colors.bg} /> : null)}
        </Svg>
      </View>
      <View style={s.row}>{['1H', '24H', '7D'].map(t => <Btn key={t} label={t} color={t === ttl ? colors.cyan : colors.muted} filled={t === ttl} onPress={() => setTtl(t)} />)}</View>
      <View style={{ borderWidth: 1, borderColor: colors.cyan, padding: 14 }}><Text style={{ color: colors.cyan, fontFamily: fonts.body, fontSize: 16 }}>neonvault.app/s/x7Kq-2077</Text></View>
      <Btn label="COPY LINK" filled />
    </Screen>
  );
}
