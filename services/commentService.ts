import { and, documentId, or, where } from 'firebase/firestore';
import { getProfilePictureUrl } from './imageStorage';
import {
  COLLECTIONS,
  createDocument,
  deleteDocument,
  getDocument,
  listDocuments,
  updateDocument,
} from './firestore';

// Reviews on an item: the filtered list for the detail screen, plus create, update, and delete.

export const getComment = (commentId) => {
  return getDocument(COLLECTIONS.comments, commentId);
};

export const createComment = (comment) => {
  return createDocument(COLLECTIONS.comments, comment);
};

export const updateComment = (commentId, comment) => {
  return updateDocument(COLLECTIONS.comments, commentId, comment);
};

export const deleteComment = (commentId) => {
  return deleteDocument(COLLECTIONS.comments, commentId);
};

/**
 * Hidden reviews stay visible only to their author.
 * Spoiler reviews are included only when showSpoilers is true.
 * Author name and photo are attached here; the card decides whether to show them
 * when the review is anonymous.
 * Firestore allows at most 30 values in an `in` filter, so author ids are deduped first.
 */
export const listCommentsForItem = async ({ itemId, currentUserId, showSpoilers }) => {
  let filter = and(
    or(
      where('hidden', '==', false),
      where('userId', '==', currentUserId),
    ),
    where('itemId', '==', itemId),
  );

  if (!showSpoilers) {
    filter = and(filter, where('hasSpoiler', '==', false));
  }

  const comments = await listDocuments(COLLECTIONS.comments, filter);
  if (comments.length === 0) {
    return [];
  }

  const authorIds = [...new Set(comments.map((comment) => comment.userId))];
  const authors = await listDocuments(COLLECTIONS.users, where(documentId(), 'in', authorIds));
  const authorsById = {};
  authors.forEach((author) => {
    authorsById[author.id] = author;
  });

  const pictureUrlByUserId = {};
  await Promise.all(authors.map(async (author) => {
    pictureUrlByUserId[author.id] = await getProfilePictureUrl(author.id);
  }));

  return comments.map((comment) => {
    const author = authorsById[comment.userId];
    if (!author) {
      return comment;
    }
    return {
      ...comment,
      authorName: author.name,
      authorPicture: pictureUrlByUserId[author.id],
    };
  });
};
