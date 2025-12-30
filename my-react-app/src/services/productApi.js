const API_URL = "http://127.0.0.1:8000/api/products";

export const getProducts = async () => {
  try {
    const res = await fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`, // nếu có login
      },
    });

    if (!res.ok) {
      throw new Error(`Lỗi API: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch products failed:", err);
    return null;
  }
};

export const getProductById = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (!res.ok) {
      throw new Error(`Lỗi API: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch product failed:", err);
    return null;
  }
};
