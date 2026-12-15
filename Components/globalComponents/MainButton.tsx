import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import cssConsts from '../../cssConsts';

const MainButton = ({ title, onPress, color, textColor = '#fff', disabled, style }) => {
  const incomingStyle = Array.isArray(style) ? style : [style];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.mainButton,
        { backgroundColor: color, opacity: pressed || disabled ? 0.7 : 1 },
        ...incomingStyle,
      ]}
    >
      <Text style={[styles.label, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  mainButton: {
    borderRadius: cssConsts.cornerRadius,
    padding: 10,
    marginVertical: 10,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default MainButton;
