import { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';

import { SantaHat, HAT_BOX } from '@/components/santa-hat';
import { santaHatOn } from '@/data/seasonal-logo';
import { useTheme } from '@/hooks/use-theme';

// The GRATEAPEX mark (G, A, cap, gold swoosh and star) from the logo.
// Two layers: the letters take the theme's logo color, the gold stays gold.
// It lights up (gold glow) while pointed at on web, or pressed on phones.

// Size of the cut-out images (assets/images/grateapex-mark-*.png).
const MARK_W = 617;
const MARK_H = 495;
const ASPECT_RATIO = MARK_W / MARK_H;

type LogoMarkProps = {
  height?: number;
  /** Never wear the seasonal hat (the sign-in page). */
  plain?: boolean;
  /** The mark sits inside a button: it must not be pressable itself, or it takes the button's tap. */
  inButton?: boolean;
};

export function LogoMark({ height = 32, plain = false, inButton = false }: LogoMarkProps) {
  const colors = useTheme();
  const [lit, setLit] = useState(false);
  // The Santa hat is only worn from 21 Dec 2026 to 3 Jan 2027 (data/seasonal-logo.ts).
  const hat = !plain && santaHatOn();

  const displayHeight = height * 1.2;
  const size = { width: displayHeight * ASPECT_RATIO, height: displayHeight };

  const art = (
      <View style={[size, styles.scaled, lit && styles.lit]}>
        <Image
          source={require('@/assets/images/grateapex-mark-letters.png')}
          style={[styles.layer, size]}
          tintColor={colors.logoLetters}
          resizeMode="contain"
        />
        <Image
          source={require('@/assets/images/grateapex-mark-gold.png')}
          style={[styles.layer, size]}
          resizeMode="contain"
        />
        {hat ? (
          <View
            pointerEvents="none"
            style={[
              styles.layer,
              {
                top: (HAT_BOX.y / MARK_H) * size.height,
                width: (HAT_BOX.width / MARK_W) * size.width,
                height: (HAT_BOX.height / MARK_H) * size.height,
              },
            ]}
          >
            <SantaHat
              width={(HAT_BOX.width / MARK_W) * size.width}
              height={(HAT_BOX.height / MARK_H) * size.height}
            />
          </View>
        ) : null}
      </View>
  );

  if (inButton) {
    // Still lights up under the pointer, without taking the press.
    return <View onPointerEnter={() => setLit(true)} onPointerLeave={() => setLit(false)}>{art}</View>;
  }
  return (
    <Pressable
      onHoverIn={() => setLit(true)}
      onHoverOut={() => setLit(false)}
      onPressIn={() => setLit(true)}
      onPressOut={() => setLit(false)}
      accessibilityRole="image"
      accessibilityLabel="GrAte Apex Hub logo"
    >
      {art}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scaled: { transform: [{ scale: 1.07 }] },
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },

  // Subtle premium glow around the mark while it is pointed at / pressed.
  // `filter` is a web-only style; on native it is ignored harmlessly, so the
  // press still reads through the slight scale.
  lit: {
    transform: [{ scale: 1.13 }],
    ...(Platform.OS === 'web'
      ? {
          filter: 'drop-shadow(0px 0px 7px rgba(253, 192, 10, 0.55))',
        }
      : null),
  },
});
