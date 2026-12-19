import { db } from '../firebase';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

export const systemLog = async (userId, action, details = '') => {
  try {
    await addDoc(collection(db, 'logs'), {
      uid: userId || 'unauthorized_access',
      event: action,
      logs_content: details,
      timestamp: serverTimestamp(),
      client_info: {
        user_agent: navigator.userAgent,
        resolution: `${window.screen.width}x${window.screen.height}`,
        url: window.location.href,
      },
    });
  } catch (e) {
    console.error('Không thể ghi nhật ký hệ thống:', e);
  }
};

export const syncUserToDb = async (user) => {
  try {
    const userRef = doc(db, 'users', user.uid);
    await setDoc(
      userRef,
      {
        identity_id: user.uid,
        email: user.email,
        display_name: user.displayName || 'Người dùng ẩn danh',
        photo_url: user.photoURL || '',
        last_access: serverTimestamp(),
        access_level: 'restricted_viewer',
        status: 'active',
      },
      { merge: true }
    );
  } catch (e) {
    console.error('Không thể đồng bộ thông tin người dùng:', e);
  }
};

// Tăng bộ đếm lượt xem mỗi khi tải trang chủ
export const incrementViewCount = async () => {
  const counterRef = doc(db, 'statistics', 'homepage');
  try {
    const docSnap = await getDoc(counterRef);
    if (!docSnap.exists()) {
      await setDoc(counterRef, { views: 1 });
    } else {
      await updateDoc(counterRef, {
        views: increment(1),
      });
    }
  } catch (e) {
    console.error('Lỗi cập nhật bộ đếm lượt xem:', e);
  }
};

// Lấy tổng số lượt xem hiện tại
export const getViewCount = async () => {
  const counterRef = doc(db, 'statistics', 'homepage');
  try {
    const docSnap = await getDoc(counterRef);
    return docSnap.exists() ? docSnap.data().views : 0;
  } catch (e) {
    console.error('Lỗi đọc bộ đếm lượt xem:', e);
    return 0;
  }
};