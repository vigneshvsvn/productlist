const API_URL = "https://fakestoreapi.com/products";

async function getProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    // Convert API product structure to our assignment structure
    const products = data.map((product) => ({
      id: product.id,
      name: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description
    }));

    return products;

  } catch (error) {
    console.error("Error:", error);
    return [];
  }
}

export default getProducts;