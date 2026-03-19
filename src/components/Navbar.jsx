import { Sun, Moon, Plus, Search, LogOut } from "lucide-react";

export default function Navbar({ search, setSearch, sort, setSort, theme, toggleTheme, onAddClick, onLogout }) {
  return (
    <nav className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center mb-6 mx-4 rounded-b-2xl transition-all duration-300">
      <div className="flex items-center gap-2">
        <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center shadow-lg">
          <span className="text-black font-bold text-xl">R</span>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent hidden md:block">
          Jewellery Lux
        </h1>
      </div>

      <div className="flex items-center gap-4 flex-1 max-w-2xl mx-8">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-4 h-4" />
          <input
            type="text"
            placeholder="Search collections..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-surface-dark rounded-full border-none focus:ring-2 focus:ring-primary outline-none transition-all dark:text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="bg-gray-100 dark:bg-surface-dark border-none px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-primary transition-all dark:text-white cursor-pointer hidden sm:block"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onAddClick}
          className="btn-primary flex items-center gap-2 !px-4 !py-2"
        >
          <Plus className="w-5 h-5 text-black" />
          <span className="hidden lg:inline text-black">Add Product</span>
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-100 dark:bg-surface-dark hover:bg-primary/20 dark:hover:bg-primary/20 transition-all text-text-light dark:text-text-dark"
        >
          {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-gray-100 dark:bg-surface-dark hover:bg-red-500/20 transition-all text-red-500"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}