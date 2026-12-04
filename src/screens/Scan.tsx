import { View, Text } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../theme';
import { Btn, Screen } from '../components/ui';

const Stat = ({ l, v, c }: { l: string; v: string; c: string }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.panel, borderLeftWidth: 3, borderColor: c, padding: 14 }}>
    <Text style={{ color: colors.text, fontFamily: fonts.body, fontSize: 16 }}>{l}</Text>
    <Text style={{ color: c, fontFamily: fonts.body, fontSize: 16 }}>{v}</Text>
  </View>
);
export default function Scan() {
  const pct = 78, r = 80, C = 2 * Math.PI * r; // TODO: real duplicate/blur detection
  return (
    <Screen title="SYSTEM SCAN" sub="CLEAN-UP PROTOCOL">
      <View style={{ alignItems: 'center' }}>
        <Svg width={200} height={200} viewBox="0 0 200 200">
          <Circle cx={100} cy={100} r={r} stroke={colors.line} strokeWidth={10} fill="none" />
          <Circle cx={100} cy={100} r={r} stroke={colors.yellow} strokeWidth={10} fill="none" strokeDasharray={`${(C * pct) / 100} ${C}`} rotation={-90} origin="100,100" />
          <SvgText x={100} y={112} textAnchor="middle" fontSize={36} fill={colors.yellow} fontFamily={fonts.display}>{pct}%</SvgText>
        </Svg>
      </View>
      <Stat l="DUPLICATES" v="12" c={colors.magenta} />
      <Stat l="BLURRY" v="9" c={colors.yellow} />
      <Stat l="RECLAIMABLE" v="1.2 GB" c={colors.cyan} />
      <Btn label="PURGE 21 FILES" color={colors.magenta} filled />
    </Screen>
  );
}
