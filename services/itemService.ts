import { and, where } from 'firebase/firestore';
import {
  COLLECTIONS,
  createDocument,
  getDocument,
  listDocuments,
  updateDocument,
} from './firestore';

// Catalog items (books, movies, games): one item, the ranked home list, and save.

export const getItem = (itemId) => {
  return getDocument(COLLECTIONS.items, itemId);
};

export const createItem = ({ author, title, image, category }) => {
  return createDocument(COLLECTIONS.items, { author, title, image, category });
};

export const updateItem = (itemId, { author, title, image }) => {
  return updateDocument(COLLECTIONS.items, itemId, { author, title, image });
};

/**
 * Weight applied to an average score before the home list is sorted.
 * Zero or one review weighs 1. Each extra review adds half of the previous
 * step (1/2, then 1/4, then 1/8, ...), so the weight climbs toward 2.
 * A high score with more reviews ranks above the same score with fewer
 * reviews, and the review count cannot raise the weight without limit.
 */
const commentConfidenceWeight = (commentsCount) => {
  if (commentsCount === 0 || commentsCount === 1) {
    return 1;
  }

  let weight = 1;
  for (let extraReviews = commentsCount - 1; extraReviews >= 1; extraReviews -= 1) {
    weight += 1 / (2 ** extraReviews);
  }
  return weight;
};

// The average is not stored on the item. It is rebuilt from every review each time the list loads.
const attachCommentStats = (items, comments) => {
  const statsByItemId = {};

  comments.forEach((comment) => {
    const current = statsByItemId[comment.itemId] ?? { commentsCount: 0, scoreTotal: 0 };
    current.commentsCount += 1;
    current.scoreTotal += comment.score;
    statsByItemId[comment.itemId] = current;
  });

  return items.map((item) => {
    const stats = statsByItemId[item.id] ?? { commentsCount: 0, scoreTotal: 0 };
    const scoreAverage = stats.commentsCount > 0 ? stats.scoreTotal / stats.commentsCount : 0;
    return {
      ...item,
      commentsCount: stats.commentsCount,
      scoreAverage,
    };
  });
};

const rankByWeightedScore = (items) => {
  return items.sort((leftItem, rightItem) => {
    const rightRank = rightItem.scoreAverage * commentConfidenceWeight(rightItem.commentsCount);
    const leftRank = leftItem.scoreAverage * commentConfidenceWeight(leftItem.commentsCount);
    return rightRank - leftRank;
  });
};

// Prefix match on titleLowercase. \uf8ff sits at the end of Unicode, so the range covers every title that starts with the typed text.
const titlePrefixFilter = (category, titleSearch) => {
  const normalizedTitle = titleSearch.toLowerCase();
  return and(
    where('category', '==', category),
    where('titleLowercase', '>=', normalizedTitle),
    where('titleLowercase', '<=', normalizedTitle + '\uf8ff'),
  );
};

// No text means every item in the category. An empty prefix range is not that
// query: it drops items with no titleLowercase, and Firestore rejects it.
const blankTitleSearch = (titleSearch) => {
  if (typeof titleSearch !== 'string') {
    return true;
  }
  return titleSearch.trim() === '';
};

export const listRankedItems = async (category, titleSearch = undefined) => {
  const filter = blankTitleSearch(titleSearch)
    ? where('category', '==', category)
    : titlePrefixFilter(category, titleSearch.trim());

  const [items, comments] = await Promise.all([
    listDocuments(COLLECTIONS.items, filter),
    listDocuments(COLLECTIONS.comments),
  ]);

  return rankByWeightedScore(attachCommentStats(items, comments));
};
