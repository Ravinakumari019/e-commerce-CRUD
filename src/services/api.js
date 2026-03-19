const BASE_URL = "https://e-commerce-crud-backend.onrender.com";

export const getProducts = async (search = "", sort = "") => {
  const res = await fetch(
    `${BASE_URL}/api/products?search=${search}&sort=${sort}`,
    {
      headers: {
        "x-password": localStorage.getItem("auth"),
      },
    }
  );

  return res.json();
};

export const addProduct = async (product) => {
  const res = await fetch(`${BASE_URL}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-password": localStorage.getItem("auth"),
    },
    body: JSON.stringify(product),
  });

  return res.json();
};

export const deleteProduct = async (id) => {
  await fetch(`${BASE_URL}/api/products/${id}`, {
    method: "DELETE",
    headers: {
      "x-password": localStorage.getItem("auth"),
    },
  });
};

export const updateProduct = async (id, product) => {
  const res = await fetch(`${BASE_URL}/api/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-password": localStorage.getItem("auth"),
    },
    body: JSON.stringify(product),
  });

  return res.json();
};