import PropTypes from 'prop-types';
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const formatScore = (scoreAverage) => {
  if (scoreAverage === null || scoreAverage === undefined || Number.isNaN(scoreAverage)) {
    return '0';
  }
  const rounded = Math.round(Number(scoreAverage) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
};

const ItemTitle = (props) => {
  const onCover = props.onCover;

  return (
    <View style={onCover ? styles.coverBar : styles.plainBar}>
      <Text style={[styles.title, onCover ? styles.coverText : styles.plainText]}>
        {props.title}
      </Text>
      <Text style={[styles.author, onCover ? styles.coverAuthor : styles.plainAuthor]}>
        {props.author}
      </Text>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Ionicons
            name="chatbubble"
            size={14}
            color={onCover ? '#FFFFFF' : '#141619'}
          />
          <Text style={[styles.statText, onCover ? styles.coverText : styles.plainText]}>
            {props.commentsCount}
          </Text>
        </View>
        <View style={styles.stat}>
          <Ionicons
            name="star"
            size={14}
            color={onCover ? '#FFFFFF' : '#141619'}
          />
          <Text style={[styles.statText, onCover ? styles.coverText : styles.plainText]}>
            {formatScore(props.scoreAverage)}
          </Text>
        </View>
      </View>
    </View>
  );
}

ItemTitle.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  commentsCount: PropTypes.number,
  scoreAverage: PropTypes.number,
  onCover: PropTypes.bool,
};

const styles = StyleSheet.create({
  coverBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 22, 25, 0.55)',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    alignItems: 'flex-end',
  },
  plainBar: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 14,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'right',
    alignSelf: 'stretch',
  },
  author: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'right',
    alignSelf: 'stretch',
    marginTop: 2,
    opacity: 0.8,
  },
  coverText: {
    color: '#FFFFFF',
  },
  plainText: {
    color: '#141619',
  },
  coverAuthor: {
    color: '#FFFFFF',
  },
  plainAuthor: {
    color: '#141619',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 14,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    marginLeft: 4,
  },
});

export default ItemTitle;
