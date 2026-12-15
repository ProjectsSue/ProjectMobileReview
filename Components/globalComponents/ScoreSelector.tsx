import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import I18n from '../../locales';
import cssConsts from '../../cssConsts';
import StarScore, { clampScore, formatStarLabel } from './StarScore';

const ScoreSelector = ({ score, onScoreChange }: { score: string | number, onScoreChange: (score: number) => void }) => {
  const hasScore = clampScore(score) > 0;

  return (
    <View style={styles.container}>
      <StarScore score={score} onScoreChange={onScoreChange} size={40} />
      <Text style={styles.value}>
        {hasScore ? `${formatStarLabel(score)} / 5` : '0 / 5'}
      </Text>
      <Text style={styles.hint}>{I18n.t('scoreHint')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  value: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
    color: cssConsts.mutedColor,
  },
  hint: {
    marginTop: 4,
    fontSize: 12,
    color: cssConsts.hintColor,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});

export default ScoreSelector;
