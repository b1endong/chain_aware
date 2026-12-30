import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Cuộn tới mục ghi sau dấu # trên URL, khi nội dung đã tải xong (ready = true).
 * Cần có vì lúc trình duyệt mở link thì bài học chưa có trên trang.
 */
export function useScrollToHash(ready) {
  const { hash, key } = useLocation(); // key đổi ở mỗi lần bấm, kể cả khi bấm lại cùng một link

  useEffect(() => {
    if (!ready || !hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0); // vd. đoạn "Giới thiệu" không có tiêu đề
  }, [ready, hash, key]);
}
