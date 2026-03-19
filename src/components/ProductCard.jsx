import { motion } from "framer-motion";

export default function ProductCard({ product, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      onClick={onClick}
      className="group relative glass p-3 rounded-3xl cursor-pointer overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
    >
      <div className="relative overflow-hidden rounded-2xl h-64 mb-4">
        <img
          src={product.image || "https://images.unsplash.com/photo-1515562141207-7a88b7ce33a7?q=80&w=2070&auto=format&fit=crop"}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          alt={product.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <span className="text-white text-sm font-medium">View Details</span>
        </div>
        <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-primary text-xs font-bold border border-white/20">
          NEW
        </div>
      </div>

      <div className="px-2 pb-2 flex-1 flex flex-col">
        <h2 className="font-bold text-xl text-text-light dark:text-text-dark mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {product.title}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2 h-10">
          {product.description || "The epitome of refinement and timeless beauty."}
        </p>

        <div className="mt-auto flex justify-between items-center">
          <p className="text-2xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</p>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-4 h-0.5 bg-primary rotate-45 transform translate-x-0.5 translate-y-0.5"></div>
            <div className="w-4 h-0.5 bg-primary -rotate-45 transform translate-x-0.5 -translate-y-0.5"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}