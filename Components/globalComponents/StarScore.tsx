import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CategoryContext } from '../../appContexts';
import cssConsts from '../../cssConsts';
import I18n from '../../locales';

const STAR_COUNT = 5;
const SCORE_MAX = 100;
const SCORE_PER_STAR = SCORE_MAX / STAR_COUNT;

// Reviews stay stored from 0 to 100. The screen shows that range as five stars.
export const clampScore = (score: string | number) => {
  const numeric = Number(score);
  if (Number.isNaN(numeric)) {
    return 0;
  }
  return Math.min(SCORE_MAX, Math.max(0, numeric));
};

export const formatStarLabel = (score: string | number) => {
  const stars = clampScore(score) / SCORE_PER_STAR;
  const rounded = Math.round(stars * 10) / 10;
  const digits = Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1);
  return I18n.locale?.startsWith('es') ? digits.replace('.', ',') : digits;
};

const fillForStar = (score: number, starNumber: number) => {
  const fraction = score / SCORE_PER_STAR - (starNumber - 1);
  if (fraction >= 0.75) {
    return 'full';
  }
  if (fraction >= 0.25) {
    return 'half';
  }
  return 'empty';
};

const StarScore = ({
  score,
  onScoreChange,
  size = 18,
  showValue = false,
  valueSuffix = '',
}: {
  score: string | number;
  onScoreChange?: (score: number) => void;
  size?: number;
  showValue?: boolean;
  valueSuffix?: string;
}) => {
  const category = useContext(CategoryContext)?.currentCategory;
  const filledColor = cssConsts[`${category}Color`] ?? '#E6A23C';
  const numericScore = clampScore(score);
  const interactive = typeof onScoreChange === 'function';

  const select = (nextScore: number) => {
    onScoreChange?.(nextScore === numericScore ? 0 : nextScore);
  };

  return (
    <View
      style={styles.row}
      accessibilityRole={interactive ? 'adjustable' : 'image'}
      accessibilityLabel={`${I18n.t('score')} ${formatStarLabel(numericScore)} / ${STAR_COUNT}`}
    >
      {Array.from({ length: STAR_COUNT }, (_, index) => {
        const starNumber = index + 1;
        const fill = fillForStar(numericScore, starNumber);
        const iconName = fill === 'full' ? 'star' : fill === 'half' ? 'star-half' : 'star-outline';
        return (
          <View key={starNumber} style={{ width: size, height: size, marginHorizontal: interactive ? 4 : 1 }}>
            <Ionicons
              name={iconName}
              size={size}
              color={fill === 'empty' ? cssConsts.quietColor : filledColor}
            />
            {interactive && (
              <>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${starNumber - 0.5} / ${STAR_COUNT}`}
                  style={styles.hitLeft}
                  onPress={() => select((starNumber - 0.5) * SCORE_PER_STAR)}
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${starNumber} / ${STAR_COUNT}`}
                  style={styles.hitRight}
                  onPress={() => select(starNumber * SCORE_PER_STAR)}
                />
              </>
            )}
          </View>
        );
      })}
      {showValue && (
        <Text style={[styles.value, { fontSize: Math.max(12, size * 0.5) }]}>
          {formatStarLabel(numericScore)}{valueSuffix}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hitLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '50%',
    height: '100%',
  },
  hitRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '50%',
    height: '100%',
  },
  value: {
    marginLeft: 6,
    color: cssConsts.mutedColor,
    fontWeight: '600',
  },
});

export default StarScore;
