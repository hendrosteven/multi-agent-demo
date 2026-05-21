export type RouteName = "chat" | "coding" | "data" | "tool";

export function routeQuestion(question: string): RouteName {
    const q = question.toLowerCase();

    if (
        q.includes("code") ||
        q.includes("program") ||
        q.includes("debug") ||
        q.includes("algorithm") ||
        q.includes("function") ||
        q.includes("typescript") ||
        q.includes("javascript") ||
        q.includes("python") ||
        q.includes("java")
    ) {
        return "coding";
    }

    if (
        q.includes("sales") ||
        q.includes("anaylisis") ||
        q.includes("csv")
    ) {
        return "data";
    }

    if (
        q.includes("time") ||
        q.includes("calculate")
    ) {
        return "tool";
    }

    return "chat";
}