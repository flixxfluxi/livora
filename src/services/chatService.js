import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  updateDoc,
  doc,
  getDocs,
  limit,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Creates or gets an existing chat thread between a buyer and a seller/agent for a property.
 */
export const getOrCreateChatThread = async (buyerId, sellerId, propertyId, propertyTitle) => {
  const chatsRef = collection(db, 'chats');
  const q = query(
    chatsRef, 
    where('propertyId', '==', propertyId),
    where('participants', 'array-contains', buyerId)
  );
  
  const querySnapshot = await getDocs(q);
  
  // Find if sellerId is also in participants (since array-contains only checks one)
  let existingChat = null;
  querySnapshot.forEach(doc => {
    const data = doc.data();
    if (data.participants.includes(sellerId)) {
      existingChat = { id: doc.id, ...data };
    }
  });

  if (existingChat) return existingChat;

  // Create new chat
  const newChatData = {
    participants: [buyerId, sellerId],
    propertyId,
    propertyTitle,
    lastMessage: '',
    lastMessageTimestamp: serverTimestamp(),
    createdAt: serverTimestamp(),
    buyerId,
    sellerId,
    status: 'new', // Leads start as new
    leadOwnership: {
      buyerId,
      ownerId: sellerId,
      assignedAt: serverTimestamp()
    }
  };

  const docRef = await addDoc(chatsRef, newChatData);
  return { id: docRef.id, ...newChatData };
};

/**
 * Updates the status of a lead (chat thread).
 */
export const updateLeadStatus = async (chatId, status) => {
  const chatRef = doc(db, 'chats', chatId);
  await updateDoc(chatRef, {
    status: status,
    updatedAt: serverTimestamp()
  });
};

/**
 * Sends a message in a chat thread.
 */
export const sendMessage = async (chatId, senderId, text) => {
  const messagesRef = collection(db, 'chats', chatId, 'messages');
  const chatRef = doc(db, 'chats', chatId);

  const messageData = {
    senderId,
    text,
    timestamp: serverTimestamp()
  };

  await addDoc(messagesRef, messageData);

  // Update last message and auto-upgrade status to 'in progress' if it was 'new'
  const chatSnap = await getDoc(chatRef);
  let statusUpdate = {};
  if (chatSnap.exists() && chatSnap.data().status === 'new' && senderId !== chatSnap.data().buyerId) {
    statusUpdate.status = 'in progress';
  }

  await updateDoc(chatRef, {
    lastMessage: text,
    lastMessageTimestamp: serverTimestamp(),
    ...statusUpdate
  });
};

/**
 * Listens to all chats for a specific user.
 * If isAdmin is true, listens to ALL chats.
 */
export const subscribeToUserChats = (userId, isAdmin, callback) => {
  const chatsRef = collection(db, 'chats');
  let q;

  if (isAdmin) {
    q = query(chatsRef, orderBy('lastMessageTimestamp', 'desc'));
  } else {
    q = query(
      chatsRef, 
      where('participants', 'array-contains', userId),
      orderBy('lastMessageTimestamp', 'desc')
    );
  }

  return onSnapshot(q, (snapshot) => {
    const chats = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(chats);
  });
};

/**
 * Listens to messages in a specific chat thread.
 */
export const subscribeToMessages = (chatId, callback) => {
  const messagesRef = collection(db, 'chats', chatId, 'messages');
  const q = query(messagesRef, orderBy('timestamp', 'asc'));

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(messages);
  });
};
