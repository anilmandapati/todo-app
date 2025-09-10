import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function ConfirmDialog({
    open,
    title,
    message,
    onConfirm,
    onCancel,
}: {
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    const cancelRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        if (open) cancelRef.current?.focus();
    }, [open]);

    function onKeyDown(e: React.KeyboardEvent) {
        if (e.key === "Escape") {
            e.preventDefault();
            onCancel();
        }
    }

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onKeyDown={onKeyDown}
                    role="dialog"
                    aria-modal="true"
                    aria-label={title}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white rounded shadow-lg p-6 max-w-sm w-full"
                    >
                        <h2 className="text-lg font-semibold text-blue-900 mb-2">{title}</h2>
                        <p className="text-gray-700 mb-4">{message}</p>
                        <div className="flex justify-end gap-2">
                            <button
                                ref={cancelRef}
                                onClick={onCancel}
                                className="px-4 py-2 border rounded"
                                aria-label="Cancel deletion"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={onConfirm}
                                className="px-4 py-2 bg-red-600 text-white rounded"
                                aria-label="Confirm deletion"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
