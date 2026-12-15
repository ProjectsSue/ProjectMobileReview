import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useScrollViewOffset } from 'react-native-reanimated';

const windowWidth = Dimensions.get('window').width;
const imageHeight = 500;

// Must sit inside the ScrollView that owns scrollRef.
// Pulling down (negative offset) zooms the image. Scrolling up moves it slower than the page, which is the parallax.
const ParallaxImage = (props) => {
  const scrollOffset = useScrollViewOffset(props['scrollRef']);
  const imageAnimatedStyle = useAnimatedStyle(() => {
  return {
    transform: 
    [
      { 
        translateY: interpolate(
          scrollOffset.value, 
          [-imageHeight, 0, imageHeight], 
          [-imageHeight / 2, 0, imageHeight * 0.75]
        ),
      },
      {
        scale: interpolate(
          scrollOffset.value,
          [-imageHeight, 0, imageHeight],
          [2, 1, 1]
        ),
      }
    ]}
  }); 

  if (props['image'] === '' || props['image'] === undefined) {
    return null;
  }
  return (
    <View style={styles.frame}>
      <Animated.Image
        style={[styles.parallax, imageAnimatedStyle]}
        source={{ uri: props['image'] }}
      />
      {props.children}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    width: windowWidth,
    height: imageHeight,
    overflow: 'hidden',
    marginBottom: 10,
  },
  parallax: {
    width: windowWidth,
    height: imageHeight,
  },
});

export default ParallaxImage;