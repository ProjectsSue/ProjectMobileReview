import { firebaseFirestore } from '../firebaseConfig';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

// Firestore collection names. Domain services use these instead of repeating the strings.
export const COLLECTIONS = {
  items: 'Items',
  comments: 'Comments',
  users: 'Users',
};

// Screens need a plain object. The document id lives on the snapshot, not in the fields.
const toDocument = (snapshot) => ({
  ...snapshot.data(),
  id: snapshot.id,
});

export const getDocument = async (collectionName, documentId) => {
  const snapshot = await getDoc(doc(firebaseFirestore, collectionName, documentId));
  if (!snapshot.exists()) {
    return null;
  }
  return toDocument(snapshot);
};

export const listDocuments = async (collectionName, filter = undefined) => {
  const collectionRef = collection(firebaseFirestore, collectionName);
  const snapshot = filter
    ? await getDocs(query(collectionRef, filter))
    : await getDocs(query(collectionRef));
  return snapshot.docs.map(toDocument);
};

export const createDocument = (collectionName, data) => {
  return addDoc(collection(firebaseFirestore, collectionName), data);
};

export const createDocumentWithId = (collectionName, documentId, data) => {
  return setDoc(doc(firebaseFirestore, collectionName, documentId), data);
};

export const updateDocument = (collectionName, documentId, data) => {
  return updateDoc(doc(firebaseFirestore, collectionName, documentId), data);
};

export const deleteDocument = (collectionName, documentId) => {
  return deleteDoc(doc(firebaseFirestore, collectionName, documentId));
};
