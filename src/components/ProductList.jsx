
import { useState, useEffect } from 'react';

export function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/public/data_json/products.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const contentType = response.headers.get('content-type');

        if (!contentType?.includes('application/json')) {
          throw new Error(
            'Invalid response! Expected JSON but received HTML or another format. Check your JSON file path.'
          );
        }

        const data = await response.json();

        if (!Array.isArray(data.products)) {
          throw new Error('Invalid JSON structure. Expected a products array.');
        }

        setProducts(data.products);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load products');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return (
      <div className="text-red-600 p-4">
        <h2 className="font-bold">Error Loading Products</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-blue-950">
        Product List
      </h2>

      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-5 mb-4 rounded-lg shadow"
        >
          <h3 className="text-xl font-bold">{product.name}</h3>

          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>Stock: {product.stock}</p>

          {Array.isArray(product.sub_items) &&
            product.sub_items.length > 0 && (
              <div className="mt-4">
                <h4 className="font-bold">Sub Items:</h4>

                {product.sub_items.map((item) => (
                  <div key={item.id} className="ml-4 mt-2">
                    <p>{item.name}</p>
                    <p>Price: ${item.price}</p>
                    <p>Stock: {item.stock}</p>
                  </div>
                ))}
              </div>
            )}
        </div>
      ))}
    </div>
  );
}
