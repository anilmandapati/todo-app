import { useState } from "react";
import { Task, Status } from "../types/task";
import { useLocalStorage } from "./useLocalStorage";
import { uid } from "../utils/uid";

export function useTasks() {
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks@figma", []);
    const [editing, setEditing] = useState<Task | null>(null);

    function addTask(title: string, description: string) {
        const now = Date.now();
        const newTask: Task = {
            id: uid(),
            title,
            description,
            status: "Pending",
            createdAt: now,
            updatedAt: now,
        };
        setTasks([newTask, ...tasks]);
    }

    function updateTask(task: Task) {
        setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
        setEditing(null);
    }

    function deleteTask(id: string) {
        setTasks(tasks.filter((t) => t.id !== id));
    }

    return { tasks, addTask, updateTask, deleteTask, editing, setEditing };
}
