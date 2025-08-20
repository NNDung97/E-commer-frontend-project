export const getFullImageUrl = (path) => {
  const base = import.meta.env.VITE_API_FILE_URL;
  return base + path;
};

// Có thể export thêm nhiều hàm khác ở đây
