import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Task, Status } from "../types";
import { useToast } from "./Toast";

export function EditTaskForm({
    task,
    onUpdate,
    onCancel,
}: {
    task: Task;
    onUpdate: (t: Task) => void;
    onCancel: () => void;
}) {
    const [title, setTitle] = useState(task.title);
    const [desc, setDesc] = useState(task.description);
    const [status, setStatus] = useState<Status>(task.status);
    const titleRef = useRef<HTMLInputElement | null>(null);
    const toast = useToast();

    useEffect(() => {
        titleRef.current?.focus();
    }, []);

    function submit() {
        if (!title.trim()) { toast("Please add title"); return };
        if (!desc.trim()) { toast("Please add description"); return };

        onUpdate({
            ...task,
            title: title.trim(),
            description: desc.trim(),
            status,
            updatedAt: Date.now(),
        });
    }

    function onKeyDown(e: React.KeyboardEvent) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
        }
        if (e.key === "Escape") {
            e.preventDefault();
            onCancel();
        }
    }

    return (
        <div className="p-4 bg-white rounded shadow space-y-4" role="dialog" aria-modal="true" aria-label="Edit task dialog">
            <div className="flex items-center gap-2">
                <ArrowLeft className="h-5 w-5 text-blue-700 cursor-pointer" onClick={onCancel} aria-hidden />
                <h2 className="text-lg font-semibold text-blue-900">Edit Task</h2>
            </div>
            <input
                ref={titleRef}
                value={title}
                onKeyDown={onKeyDown}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border px-3 py-2 rounded"
                aria-label="Edit task title"
            />
            <textarea
                value={desc}
                onKeyDown={onKeyDown}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full border px-3 py-2 rounded"
                aria-label="Edit task description"
            />
            <div>
                <label className="block text-sm mb-1">Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Status)}
                    className="w-full border px-3 py-2 rounded"
                    aria-label="Edit task status"
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>
            </div>
            <div className="flex justify-end gap-2">
                <button onClick={onCancel} className="px-4 py-2 border rounded text-blue-700" aria-label="Cancel editing task">
                    Cancel
                </button>
                <button onClick={submit} className="px-4 py-2 bg-blue-700 text-white rounded" aria-label="Save task changes">
                    Save
                </button>
            </div>
        </div>
    );
}
