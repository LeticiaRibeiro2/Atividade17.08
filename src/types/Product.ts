export interface Product{
    id: string;
    title: string;
    quantidade: number;
    completed: boolean;
    createdAt: string;
}

export type FilterType  = "todas" | "pendentes" | "concluidas"