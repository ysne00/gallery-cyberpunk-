import { useEffect, useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { usePhotos } from '../hooks/usePhotos';
import { Btn, Lines, Screen } from '../components/ui';

export default function Braindance() {
  const { assets } = usePhotos(12);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play || !assets.length) return;
    const t = setInterval(() => setI(x => (x + 1) % assets.length), 2500);
    return () => clearInterval(t);
  }, [play, assets.length]);
  return (
    <Screen title="BRAINDANCE" sub="SLIDESHOW">
      <View style={{ height: 480, backgroundColor: '#000' }}>
        {assets[i] && <Image source={{ uri: assets[i].uri }} style={StyleSheet.absoluteFill} resizeMode="contain" />}
        <Lines opacity={0.25} />
      </View>
      <Btn label={play ? 'PAUSE' : 'PLAY'} color={colors.magenta} filled onPress={() => setPlay(!play)} />
    </Screen>
  );
}
