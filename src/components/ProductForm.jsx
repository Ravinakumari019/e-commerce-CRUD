import { useState } from "react";
import { Image as ImageIcon, Tag, FileText, IndianRupee } from "lucide-react";

export default function ProductForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.price) return alert("Title and Price are required.");

    onAdd({
      ...form,
      price: Number(form.price)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        <div className="relative group">
          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-5 h-5" />
          <input
            name="title"
            placeholder="Piece Title"
            className="w-full pl-11 pr-4 py-3 bg-gray-100 dark:bg-surface-dark rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all dark:text-white"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative group">
          <FileText className="absolute left-3 top-6 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-5 h-5" />
          <textarea
            name="description"
            placeholder="Exquisite legacy..."
            rows="3"
            className="w-full pl-11 pr-4 py-3 bg-gray-100 dark:bg-surface-dark rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all dark:text-white resize-none"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative group">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-5 h-5" />
            <input
              name="price"
              type="number"
              placeholder="Price"
              className="w-full pl-11 pr-4 py-3 bg-gray-100 dark:bg-surface-dark rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all dark:text-white"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="relative group">
            <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors w-5 h-5" />
            <input
              name="image"
              placeholder="Image URL"
              className="w-full pl-11 pr-4 py-3 bg-gray-100 dark:bg-surface-dark rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all dark:text-white"
              value={form.image}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 px-6 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          Cancel
        </button>
        <button className="flex-2 btn-primary py-3 px-6">
          Add Masterpiece
        </button>
      </div>
    </form>
  );
}