import { useState } from "react";
import { X, Trash2, Edit2, Check, XCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductDetails({ product, onClose, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ ...product });

    const handleUpdateSubmit = async () => {
        await onUpdate(product.id, {
            ...editForm,
            price: Number(editForm.price)
        });
        setIsEditing(false);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="glass max-w-4xl w-full rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
                <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                    <img src={product.image} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 left-4 p-2 bg-black/40 text-white rounded-full hover:bg-black/60 md:hidden"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="w-full md:w-1/2 p-8 flex flex-col h-full bg-surface-light dark:bg-surface-dark bg-opacity-80 dark:bg-opacity-80">
                    <div className="flex justify-between items-start mb-6 w-full">
                        <h2 className="text-sm font-bold tracking-widest text-primary uppercase">Exclusive Jewellery</h2>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors hidden md:block"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                        {isEditing ? (
                            <>
                                <input
                                    className="w-full text-3xl font-bold bg-transparent border-b border-primary outline-none text-text-light dark:text-text-dark"
                                    value={editForm.title}
                                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                />
                                <input
                                    type="number"
                                    className="w-full text-2xl font-semibold bg-transparent border-b border-gray-300 dark:border-gray-700 outline-none text-primary"
                                    value={editForm.price}
                                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                                />
                                <textarea
                                    className="w-full h-32 bg-transparent border border-gray-300 dark:border-gray-700 p-2 rounded-xl outline-none resize-none text-gray-600 dark:text-gray-300"
                                    value={editForm.description}
                                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                />
                                <input
                                    className="w-full text-sm bg-transparent border-b border-gray-300 dark:border-gray-700 outline-none text-gray-400"
                                    value={editForm.image}
                                    placeholder="Image URL"
                                    onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                                />
                            </>
                        ) : (
                            <>
                                <h1 className="text-4xl font-bold text-text-light dark:text-text-dark">{product.title}</h1>
                                <p className="text-3xl font-semibold text-primary">₹{product.price.toLocaleString('en-IN')}</p>
                                <div className="w-12 h-1 bg-primary rounded-full"></div>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                    {product.description || "Indulge in the brilliance of this handcrafted piece, designed to capture the essence of luxury and sophistication."}
                                </p>

                                <div className="pt-8 space-y-4">
                                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>In Stock & Ready for Delivery</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span>Free Insured Shipping</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="pt-10 flex gap-4">
                        {isEditing ? (
                            <>
                                <button
                                    onClick={handleUpdateSubmit}
                                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                                >
                                    <Check className="w-5 h-5" />
                                    Save Changes
                                </button>
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-full text-red-500 hover:bg-red-500/10 transition-all flex items-center gap-2"
                                >
                                    <XCircle className="w-5 h-5" />
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="btn-primary flex-2 flex items-center justify-center gap-2"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    Edit Piece
                                </button>
                                <button
                                    onClick={() => onDelete(product.id)}
                                    className="p-3 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 shadow-md transform hover:scale-105"
                                    title="Remove from collection"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
