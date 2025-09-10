export type Status = "Pending" | "In Progress" | "Completed";

export type Task = {
    id: string;
    title: string;
    description: string;
    status: Status;
    createdAt: number;
    updatedAt: number;
};
