import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import baseStyles from '../../baseStyles';
import MainButton from '../globalComponents/MainButton';
import ScoreSelector from '../globalComponents/ScoreSelector';
import Comment from '../globalComponents/Comment';
import I18n from '../../locales';
import { CategoryContext, UserContext } from '../../appContexts';
import cssConsts, { categorySoftColor } from '../../cssConsts';
import { createComment, getComment, updateComment } from '../../services/commentService';

const ReviewTagCheckbox = ({ label, width, checked, onToggle }) => (
  <BouncyCheckbox
    isChecked={checked}
    onPress={onToggle}
    text={label}
    textStyle={{ fontSize: 12, textDecorationLine: "none" }}
    style={{ width }}
    size={20}
  />
);

const CommentForm = ({ navigation, route }) => {
  const [hasSpoilers, setHasSpoilers] = useState(false);
  const [anonymous, setAnonymous] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [score, setScore] = useState<string | number>('0');
  const userId = useContext(UserContext).id;
  const currentCategory = useContext(CategoryContext).currentCategory;
  const commentId = route.params?.commentId;
  const itemId = route.params?.itemId;

  function saveComment() {
    const fields = {
      anonymous,
      hasSpoiler: hasSpoilers,
      hidden,
      score,
      comment: commentText,
    };
    const save = commentId === undefined
      ? createComment({ ...fields, userId, itemId })
      : updateComment(commentId, fields);

    save.then(() => {
      if (itemId) {
        navigation.navigate({
          name: 'Item',
          params: { itemId },
          merge: false,
        });
        return;
      }
      navigation.goBack();
    }).catch((error) => {
      console.log(commentId === undefined ? 'Error creating comment' : 'Error updating comment', error);
    });
  }

  useEffect(() => {
    if (commentId === '' || commentId === undefined) {
      setHasSpoilers(false);
      setAnonymous(false);
      setHidden(false);
      setScore(0);
      setCommentText('');
      return;
    }

    getComment(commentId).then((loadedComment) => {
      if (!loadedComment) {
        return;
      }
      setHasSpoilers(loadedComment.hasSpoiler);
      setAnonymous(loadedComment.anonymous);
      setHidden(loadedComment.hidden);
      setScore(loadedComment.score);
      setCommentText(loadedComment.comment);
    });
  }, [route]);

  return (
    <ScrollView style={[baseStyles.softBackground]} contentContainerStyle={[baseStyles.alignCenter]}>
      <ScoreSelector score={score} onScoreChange={setScore} />
      <View style={[baseStyles.flexRow, baseStyles.justifyEvenly, baseStyles.width100]}>
        <ReviewTagCheckbox label={I18n.t('spoilersTag')} width={80} checked={hasSpoilers} onToggle={setHasSpoilers} />
        <ReviewTagCheckbox label={I18n.t('anonymousTag')} width={100} checked={anonymous} onToggle={setAnonymous} />
        <ReviewTagCheckbox label={I18n.t('hiddenTag')} width={80} checked={hidden} onToggle={setHidden} />
      </View>
      <Comment commentText={commentText} onCommentTextChange={setCommentText} />
      <MainButton
        title={commentId !== undefined ? I18n.t('updateReview') : I18n.t('addReview')}
        color={categorySoftColor(currentCategory)}
        textColor={cssConsts.inkColor}
        onPress={saveComment}
      />
    </ScrollView>
  );
}

export default CommentForm;
