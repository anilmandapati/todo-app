import { motion } from "framer-motion";
import { Trash2, PencilLine } from "lucide-react";
import { Task } from "../types";

const itemVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
    removed: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
};

export function TaskItem({
    task,
    onEdit,
    onDelete,
}: {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
}) {
    // Get first letter of title (fallback to ? if empty)
    const initial = task.title?.charAt(0).toUpperCase() || "?";

    return (
        <motion.div
            layout
            initial="hidden"
            animate="visible"
            exit="removed"
            variants={itemVariants}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="p-3 border rounded mb-2 bg-white shadow hover:shadow-md transition"
            role="listitem"
            aria-label={`Task ${task.title}`}
        >
            <div className="flex justify-between items-start">
                {/* Left side: avatar + content */}
                <div className="flex items-start gap-3">
                    {/* Round avatar */}
                    <div className="h-8 w-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                        {initial}
                    </div>

                    <div>
                        <h3 className="font-semibold text-blue-900">{task.title}</h3>
                        <p className="text-sm text-gray-600">{task.description}</p>
                    </div>
                </div>

                {/* Status */}
                <div className="mt-1 text-sm" aria-hidden>
                    {task.status === "Pending" && (
                        <span className="text-gray-600">● Pending</span>
                    )}
                    {task.status === "In Progress" && (
                        <span className="text-yellow-500">● In Progress</span>
                    )}
                    {task.status === "Completed" && (
                        <span className="text-green-600">● Completed</span>
                    )}
                </div>
            </div>

            <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-400">
                    {new Date(task.createdAt).toDateString()}
                </p>

                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-1 text-blue-600 hover:text-blue-800"
                        aria-label={`Edit ${task.title}`}
                        title="Edit"
                    >
                        <PencilLine className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-1 text-red-600 hover:text-red-800"
                        aria-label={`Delete ${task.title}`}
                        title="Delete"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
