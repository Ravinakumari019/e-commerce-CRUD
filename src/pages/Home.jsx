import { useCallback, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";
import ProductDetails from "../components/ProductDetails";
import { addProduct, getProducts, deleteProduct, updateProduct } from "../services/api";
import { AnimatePresence, motion } from "framer-motion";

export default function Home({ theme, toggleTheme, onLogout }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts(search, sort);
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  }, [search, sort]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleAdd = async (product) => {
    await addProduct(product);
    setShowAddModal(false);
    loadProducts();
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this exquisite piece?")) {
      await deleteProduct(id);
      setSelectedProduct(null);
      loadProducts();
    }
  };

  const handleUpdate = async (id, product) => {
    await updateProduct(id, product);
    setSelectedProduct(null);
    loadProducts();
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        theme={theme}
        toggleTheme={toggleTheme}
        onAddClick={() => setShowAddModal(true)}
        onLogout={onLogout}
      />

      <main className="px-6">
        <header className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-text-light dark:text-text-dark mb-2">Exquisite Collection</h2>
          <p className="text-gray-500 dark:text-gray-400">Timeless elegance, crafted just for you.</p>
        </header>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={() => setSelectedProduct(p)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-20 opacity-50">
            <p className="text-xl">No products found in our collection.</p>
          </div>
        )}
      </main>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass max-w-lg w-full p-8 rounded-3xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">New Masterpiece</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-red-500 transition-colors">✕</button>
              </div>
              <ProductForm onAdd={handleAdd} onCancel={() => setShowAddModal(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}