import { firebaseStorage } from '../firebaseConfig';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

const DEFAULT_PROFILE_PICTURE_PATH = 'profile_picture_default.jpeg';

// One file per account. The same path is used when uploading and when loading the avatar.
export const profilePicturePath = (userId) => `${userId}-profilePicture`;

export const getImageUrl = (path) => {
  return getDownloadURL(ref(firebaseStorage, path));
};

export const uploadImage = (path, file) => {
  return uploadBytes(ref(firebaseStorage, path), file);
};

// Accounts with no upload still need an avatar, so a missing file falls back to the shared default.
export const getProfilePictureUrl = async (userId) => {
  try {
    return await getImageUrl(profilePicturePath(userId));
  } catch (error) {
    try {
      return await getImageUrl(DEFAULT_PROFILE_PICTURE_PATH);
    } catch (fallbackError) {
      console.log('error', fallbackError);
      return undefined;
    }
  }
};
