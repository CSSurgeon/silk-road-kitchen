import { StyleSheet, Text, View } from 'react-native';

import { MenuItem } from '@/models';
import { colors, titleFont } from '@/theme';

type Props = { item: MenuItem; size: number; radius?: number; wide?: boolean };

// Placeholder for a dish photo: a warm tile with the Uzbek name.
// Replace with <Image> when the restaurant sends real photos.
export function DishImage({ item, size, radius = 16, wide = false }: Props) {
  return (
    <View
      style={[
        styles.tile,
        { backgroundColor: item.tint, height: size, borderRadius: radius },
        wide ? { alignSelf: 'stretch' } : { width: size },
      ]}>
      <Text style={[styles.text, { fontSize: wide ? 28 : Math.max(11, size / 7) }]} numberOfLines={2}>
        {item.uzName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center', padding: 6 },
  text: { color: colors.muted, fontFamily: titleFont, fontWeight: '700', textAlign: 'center' },
});
