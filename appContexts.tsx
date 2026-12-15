import { createContext } from 'react';

// Signed-in profile: { id, name, profilePicture }. id is the Firebase Auth uid.
export const UserContext = createContext(null);
// Home list and forms share the active catalog: 'book', 'movie', or 'game'.
export const CategoryContext = createContext(null);
// Avatar url for the drawer and the profile screen, plus the setter used after a new photo is picked.
export const ProfilePictureContext = createContext({
  profilePicture: null,
  setProfilePicture: (url) => {}
});