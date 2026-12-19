import { db } from '../firebase';
import { doc, updateDoc, increment, getDoc, setDoc } from "firebase/firestore";

export const systemLog = async (userId, action, details = "") => {
  try {
    await addDoc(collection(db, "logs"), {
      uid: userId || "unauthorized_access",
      event: action,
      logs_content: details,
      timestamp: serverTimestamp(),
      client_info: {
        user_agent: navigator.userAgent,
        resolution: `${window.screen.width}x${window.screen.height}`,
        url: window.location.href
      }
    });
  } catch (e) {
    console.error("Critical Failure: Unable to write to System Logs", e);
  }
};

export const syncUserToDb = async (user) => {
  try {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      identity_id: user.uid,
      email: user.email,
      display_name: user.displayName || "Unknown Subject",
      photo_url: user.photoURL || "",
      last_access: serverTimestamp(),
      access_level: "restricted_viewer",
      status: "active"
    }, { merge: true });
  } catch (e) {
    console.error("Critical Failure: Identity Synchronization Failed", e);
  }
};

// Hàm tăng bộ đếm lượt xem (Mỗi lần load trang chủ gọi 1 lần)
export const incrementViewCount = async () => {
  const counterRef = doc(db, "statistics", "homepage");
  try {
    const docSnap = await getDoc(counterRef);
    if (!docSnap.exists()) {
      // Nếu chưa có bảng statistics, tạo mới với giá trị 1
      await setDoc(counterRef, { views: 1 });
    } else {
      // Nếu đã có, tăng thêm 1 đơn vị
      await updateDoc(counterRef, {
        views: increment(1)
      });
    }
  } catch (e) {
    console.error("Lỗi cập nhật bộ đếm:", e);
  }
};

// Hàm lấy số lượng lượt xem hiện tại
export const getViewCount = async () => {
  const counterRef = doc(db, "statistics", "homepage");
  const docSnap = await getDoc(counterRef);
  return docSnap.exists() ? docSnap.data().views : 0;
};