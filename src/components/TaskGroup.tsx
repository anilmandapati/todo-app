import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Task } from "../types";
import { TaskItem } from "./TaskItem";
import { AnimatePresence } from "framer-motion";

export function TaskGroup({
    title,
    tasks,
    onEdit,
    onDelete,
}: {
    title: string;
    tasks: Task[];
    onEdit: (t: Task) => void;
    onDelete: (id: string) => void;
}) {
    const [open, setOpen] = useState(true);

    return (
        <div className="mb-4" role="region" aria-labelledby={`group-${title}`}>
            <button
                id={`group-${title}`}
                className="flex justify-between w-full px-2 py-2 bg-gray-100 rounded"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <span className="font-semibold">
                    {title} ({tasks.length})
                </span>
                {open ? <ChevronUp /> : <ChevronDown />}
            </button>
            {open && (
                <div className="mt-2" role="list" aria-label={`${title} tasks list`}>
                    {tasks.length === 0 && <p className="text-sm text-gray-500 px-2">No tasks</p>}
                    <AnimatePresence initial={false}>
                        {tasks.map((t) => (
                            <TaskItem key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
