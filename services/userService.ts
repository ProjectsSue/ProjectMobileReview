import { COLLECTIONS, createDocumentWithId, getDocument, updateDocument } from './firestore';

// Profile documents only. Sign-in and sign-up stay in Firebase Auth.

export const getUser = (userId) => {
  return getDocument(COLLECTIONS.users, userId);
};

export const createUserProfile = (userId, email) => {
  return createDocumentWithId(COLLECTIONS.users, userId, {
    name: email,
    profilePicture: '',
  });
};

export const updateUserProfile = (userId, profile) => {
  return updateDocument(COLLECTIONS.users, userId, profile);
};
