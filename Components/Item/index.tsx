import { ActivityIndicator, Dimensions, View } from 'react-native';
import ItemTitle from './Title';
import React, { useCallback, useContext, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Animated, { useAnimatedRef } from 'react-native-reanimated';
import ReviewSection from './ReviewSection';
import MainButton from '../globalComponents/MainButton';
import AppLoading from '../../AppLoading';
import ParallaxImage from '../globalComponents/ParallaxImage';
import I18n from '../../locales';
import { CategoryContext, UserContext } from '../../appContexts';
import BouncyCheckbox from 'react-native-bouncy-checkbox/build/dist/BouncyCheckbox';
import baseStyles from '../../baseStyles';
import cssConsts, { categorySoftColor } from '../../cssConsts';
import { getItem } from '../../services/itemService';
import { listCommentsForItem } from '../../services/commentService';

const windowWidth = Dimensions.get('window').width;

const Item = ({ navigation, route }) => {
  const user = useContext(UserContext);
  const [loadingItem, setLoadingItem] = useState(true);
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [itemId, setItemId] = useState('');
  const [loadingComments, setLoadingComments] = useState(true);
  const [comments, setComments] = useState([]);
  const [item, setItem] = useState({});
  const scrollRef = useAnimatedRef<Animated.ScrollView|null>();
  const currentCategory = useContext(CategoryContext).currentCategory;

  // The drawer keeps this screen mounted, so a new itemId has to reset it during render
  // before the effects below read the id.
  const routeItemId = route.params?.itemId ?? '';
  if (routeItemId !== itemId) {
    setLoadingItem(true);
    setShowSpoilers(false);
    setItemId(routeItemId);
  }

  // Focus reloads the item and its reviews. Creating either one returns to this
  // screen with the same mounted instance, so mount-only effects would miss them.
  useFocusEffect(
    useCallback(() => {
      if (!itemId) {
        return undefined;
      }

      let active = true;
      getItem(itemId).then((loadedItem) => {
        if (!active) {
          return;
        }
        setItem(loadedItem ?? {});
        setLoadingItem(false);
      }).catch((error) => {
        console.log('error', error);
        if (active) {
          setLoadingItem(false);
        }
      });

      setLoadingComments(true);
      listCommentsForItem({
        itemId,
        currentUserId: user.id,
        showSpoilers,
      }).then((loadedComments) => {
        if (!active) {
          return;
        }
        setComments(loadedComments);
        setLoadingComments(false);
      }).catch((error) => {
        console.log('error', error);
        if (active) {
          setLoadingComments(false);
        }
      });

      return () => {
        active = false;
      };
    }, [itemId, showSpoilers, user.id])
  );

  if (loadingItem) {
    return (
      <View>
        <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
          <AppLoading />
        </Animated.ScrollView>
      </View>
    );
  }

  const scoreAverage = comments.length === 0
    ? 0
    : comments.reduce((total, comment) => total + Number(comment.score ?? 0), 0) / comments.length;
  const hasCover = item['image'] !== '' && item['image'] !== undefined;
  const caption = (
    <ItemTitle
      title={item['title']}
      author={item['author']}
      commentsCount={comments.length}
      scoreAverage={scoreAverage}
      onCover={hasCover}
    />
  );

  return (
    <View style={[baseStyles.softBackground, baseStyles.flexColumn]}>
      <Animated.ScrollView style={[baseStyles.softBackground]} ref={scrollRef} scrollEventThrottle={16}>
        {hasCover ? (
          <ParallaxImage scrollRef={scrollRef} image={item['image']}>
            {caption}
          </ParallaxImage>
        ) : caption}
        <View style={[baseStyles.flexRow, baseStyles.justifyCenter, baseStyles.softBackground, { width: windowWidth }]}>
          <BouncyCheckbox
            isChecked={showSpoilers}
            onPress={setShowSpoilers}
            text={I18n.t('spoilersFilter')}
            textStyle={[{ fontSize: 12, textDecorationLine: "none" }]}
            style={[{ width: 100 }, baseStyles.marginBottom10]}
            size={20}
          />
        </View>
        {loadingComments ? <ActivityIndicator size="large" color={cssConsts[currentCategory + 'Color']} /> : <ReviewSection reviews={comments} navigation={navigation} />}
        <MainButton title={I18n.t('bookAddReviewButton')} color={categorySoftColor(currentCategory)} textColor={cssConsts.inkColor} onPress={() => navigation.navigate({ name: 'CommentForm', params: { itemId }, merge: false })} />
      </Animated.ScrollView>
    </View>
  );
}

export default Item;
