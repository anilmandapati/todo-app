import { useState, useMemo } from "react";
import { Plus, Delete } from "lucide-react";
import { useTasks } from "./hooks/useTasks";
import { AddTaskForm } from "./components/AddTaskForm";
import { EditTaskForm } from "./components/EditTaskForm";
import { TaskGroup } from "./components/TaskGroup";
import { ToastProvider, useToast } from "./components/Toast";
import { ConfirmDialog } from "./components/ConfirmDialog";

type Filter = "All" | "Completed" | "In Progress" | "Pending";

function AppInner() {
  const { tasks, addTask, updateTask, deleteTask, editing, setEditing } = useTasks();
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const toast = useToast();

  // --- Filtering ---
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let filteredTasks = tasks.filter((t) => t.title.toLowerCase().includes(q));
    if (filter === "Completed") return filteredTasks.filter((t) => t.status === "Completed");
    if (filter === "In Progress") return filteredTasks.filter((t) => t.status === "In Progress");
    if (filter === "Pending") return filteredTasks.filter((t) => t.status === "Pending");
    return filteredTasks;
  }, [tasks, search, filter]);

  // --- Actions ---
  function handleAdd(title: string, desc: string) {
    addTask(title, desc);
    setAdding(false);
    toast("Task added ✔️");
  }

  function handleUpdate(task: any) {
    updateTask(task);
    toast("Task updated ✨");
  }

  function handleDelete(id: string) {
    setConfirmId(id);
  }

  function confirmDelete() {
    if (confirmId) {
      deleteTask(confirmId);
      toast("Task deleted 🗑️");
      setConfirmId(null);
    }
  }

  // --- Render ---
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="w-full max-w-xl mx-auto bg-white shadow rounded-lg flex flex-col">
        {/* Header */}
        <header className="bg-blue-900 text-white px-4 py-3 font-semibold text-lg sm:text-xl rounded-t-lg">
          TO-DO APP
        </header>

        <div className="p-4 sm:p-6 flex-1">
          {!adding && !editing && (
            <>
              {/* Search + Add row */}
              <div className="flex flex-col sm:flex-row gap-2 mb-4">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search To-Do"
                  className="flex-1 border px-3 py-2 rounded text-sm sm:text-base"
                />

                <div className="flex gap-2">
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="px-3 py-2 bg-red-600 text-white rounded flex items-center gap-1 text-sm sm:text-base"
                    >
                      <Delete className="h-4 w-4" /> Clear
                    </button>
                  )}
                  <button
                    onClick={() => setAdding(true)}
                    className="px-3 py-2 bg-blue-700 text-white rounded flex items-center gap-1 text-sm sm:text-base"
                  >
                    <Plus className="h-4 w-4" /> Add
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(["All", "Pending", "In Progress", "Completed"] as Filter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded border text-sm sm:text-base ${filter === f ? "bg-blue-700 text-white" : "bg-white"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {/* Groups */}
              <TaskGroup
                title="In Progress"
                tasks={filtered.filter((t) => t.status === "In Progress")}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
              <TaskGroup
                title="Pending"
                tasks={filtered.filter((t) => t.status === "Pending")}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
              <TaskGroup
                title="Completed"
                tasks={filtered.filter((t) => t.status === "Completed")}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            </>
          )}

          {adding && (
            <AddTaskForm onAdd={handleAdd} onCancel={() => setAdding(false)} />
          )}
          {editing && (
            <EditTaskForm
              task={editing}
              onUpdate={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </div>
      </div>

      {/* Confirm dialog */}
      <ConfirmDialog
        open={!!confirmId}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setConfirmId(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}
