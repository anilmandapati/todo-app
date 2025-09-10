import { useEffect, useRef, useState } from "react";
import { useToast } from "./Toast";

export function AddTaskForm({
    onAdd,
    onCancel,
}: {
    onAdd: (title: string, description: string) => void;
    onCancel: () => void;
}) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const titleRef = useRef<HTMLInputElement | null>(null);
    const toast = useToast();

    useEffect(() => {
        titleRef.current?.focus();
    }, []);

    function submit() {
        if (!title.trim()) { toast("Please add title"); return };
        if (!desc.trim()) { toast("Please add description"); return };
        onAdd(title.trim(), desc.trim());
        setTitle("");
        setDesc("");
    }

    function onKeyDown(e: React.KeyboardEvent) {
        // Enter to submit (but allow Shift+Enter for newline)
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
        }
        // Esc to cancel
        if (e.key === "Escape") {
            e.preventDefault();
            onCancel();
        }
    }

    return (
        <div className="p-4 bg-white rounded shadow space-y-4" role="dialog" aria-modal="true" aria-label="Add task dialog">
            <h2 className="text-lg font-semibold text-blue-900">Add Task</h2>
            <input
                ref={titleRef}
                value={title}
                onKeyDown={onKeyDown}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter the title"
                className="w-full border px-3 py-2 rounded"
                aria-label="Task title"
            />
            <textarea
                value={desc}
                onKeyDown={onKeyDown}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Enter the description (Shift+Enter for newline)"
                className="w-full border px-3 py-2 rounded"
                aria-label="Task description"
            />
            <div className="flex justify-end gap-2">
                <button onClick={onCancel} className="px-4 py-2 border rounded text-blue-700" aria-label="Cancel adding task">
                    Cancel
                </button>
                <button onClick={submit} className="px-4 py-2 bg-blue-700 text-white rounded" aria-label="Add task">
                    Add
                </button>
            </div>
        </div>
    );
}
