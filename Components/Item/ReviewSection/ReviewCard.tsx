import PropTypes from 'prop-types'; 
import React, { useContext, useState } from 'react';
import { StyleSheet, Image, View, Text, Alert, Pressable, LayoutAnimation, Platform, UIManager } from 'react-native';
import baseStyles from '../../../baseStyles';
import cssConsts from '../../../cssConsts';
import Ionicons from '@expo/vector-icons/Ionicons';
import I18n from '../../../locales';
import { CategoryContext, UserContext } from '../../../appContexts';
import { deleteComment } from '../../../services/commentService';
import StarScore from '../../globalComponents/StarScore';

const PREVIEW_LINES = 3;
const BODY_PADDING = 15;

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ReviewCard = (props) => {
  const user = useContext(UserContext);
  const category = useContext(CategoryContext)?.currentCategory;
  const accent = cssConsts[`${category}Color`] ?? cssConsts.mutedColor;
  const [expanded, setExpanded] = useState(false);
  const [lineCount, setLineCount] = useState(0);
  const [textWidth, setTextWidth] = useState(0);
  const reviewPicture = props.review.anonymous ? '../../../assets/profile_picture_default.jpeg' : props.review.authorPicture;
  const reviewAuthor = props.review.anonymous ? I18n.t('anonymousTag') : props.review.authorName;
  const comment = props.review.comment ?? '';
  const overflows = lineCount > PREVIEW_LINES;
  const collapsed = !expanded && (lineCount === 0 || overflows);

  const toggleComment = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((open) => !open);
  };

  const measureBody = (event) => {
    const nextWidth = Math.round(event.nativeEvent.layout.width - BODY_PADDING * 2);
    if (nextWidth > 0 && nextWidth !== textWidth) {
      setTextWidth(nextWidth);
    }
  };

  const EditIcon = () => {
    if (props.review.userId === user.id) {
      return (
        <Ionicons name={"create-outline" }
                    onPress={() => props.navigation.navigate({ name: 'CommentForm', params: { commentId: props.review.id, itemId: props.review.itemId }, merge: false })}
                    size={16}
                    style={[baseStyles.marginRight10]}
                    color={cssConsts.quietColor}/>
      )
    }
  }

  const DeleteIcon = () => {
    if (props.review.userId === user.id) {
      return (
        <Ionicons name={"trash-outline" }
                    onPress={() => confirmDeleteReview()}
                    size={16}
                    style={[baseStyles.marginRight10]}
                    color="red"/>
      )
    }
  }
      
  const ReviewIcons = () => {
    return (
      <View style={[styles.icon, baseStyles.flexRow]}>
        <EditIcon/>
        <DeleteIcon/>
      </View>
    )
  }

  const confirmDeleteReview = () => {
    Alert.alert('Delete Review', 'Are you sure you want to delete this review?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {text: 'Delete', onPress: () => deleteReview(props.review.id)},
    ]);
  }

  function deleteReview(reviewId) {
    deleteComment(reviewId).then(() => {
      console.log('Review deleted', reviewId);
    }).catch((error) => {
      console.log('Error deleting review', error);
    });
  }

  return (
    <View style={[baseStyles.whiterBackground, baseStyles.card, styles.cardList]}>
      <View style={[baseStyles.flexRow, baseStyles.alignCenter]}>
        <Image style={styles.authorPicture} source={{ uri: reviewPicture }}/>
        <View style={[baseStyles.flexColumn, baseStyles.justifyCenter, styles.author]}>
          <Text style={[baseStyles.minorTitle]}>
            {reviewAuthor}
          </Text>
          <StarScore score={props.review.score} size={14} showValue valueSuffix=" / 5" />
        </View>
        <ReviewIcons/>
      </View>
      <Pressable
        style={({ pressed }) => [styles.body, pressed && overflows && styles.pressed]}
        onLayout={measureBody}
        onPress={toggleComment}
        disabled={!overflows}
        accessibilityRole={overflows ? 'button' : undefined}
        accessibilityState={overflows ? { expanded } : undefined}
      >
        <Text
          style={styles.comment}
          numberOfLines={collapsed ? PREVIEW_LINES : undefined}
          ellipsizeMode="tail"
        >
          {comment}
        </Text>
        {overflows && (
          <View style={styles.moreRow}>
            <Text style={[styles.more, { color: accent }]}>
              {expanded ? I18n.t('seeLess') : I18n.t('seeMore')}
            </Text>
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={accent}
            />
          </View>
        )}
        {textWidth > 0 && (
          <Text
            style={[styles.measure, { width: textWidth }]}
            accessible={false}
            accessibilityElementsHidden
            importantForAccessibility="no"
            pointerEvents="none"
            onTextLayout={(event) => {
              const next = event.nativeEvent.lines.length;
              if (next !== lineCount) {
                setLineCount(next);
              }
            }}
          >
            {comment}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

ReviewCard.propTypes = {
  review: PropTypes.shape({
    id: PropTypes.string,
    authorName: PropTypes.string,
    authorPicture: PropTypes.string,
    anonymous: PropTypes.bool,
    score: PropTypes.number,
    comment: PropTypes.string
  }),
  navigation: PropTypes.object
};

const styles = StyleSheet.create({
  authorPicture: {
    width: 50,
    height: 50,
    borderRadius: 50,
    margin: 10,
  },
  cardList: {
    marginBottom: 10,
    width: '90%',
  },
  author: {
    flexShrink: 1,
  },
  icon: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    flexGrow: 1,
    alignItems: 'flex-end',
  },
  body: {
    paddingHorizontal: BODY_PADDING,
    paddingBottom: 14,
  },
  pressed: {
    opacity: 0.65,
  },
  comment: {
    marginTop: 2,
    fontSize: 16,
    lineHeight: 24,
    color: '#1a1a1a',
  },
  moreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 6,
    gap: 2,
  },
  more: {
    fontSize: 14,
    fontWeight: '600',
  },
  measure: {
    position: 'absolute',
    opacity: 0,
    left: BODY_PADDING,
    top: 0,
    fontSize: 16,
    lineHeight: 24,
  },
});

export default ReviewCard;