type MemoryItem = {
    timestamp: string;
    question: string;
    answer: string;
    route: string;
};

const memory: MemoryItem[] = [];

export function saveMemory(item: Omit<MemoryItem, 'timestamp'>) {
    memory.push({
        ...item,
        timestamp: new Date().toISOString(),
    });
    if (memory.length > 20) {
        memory.shift(); // Remove the oldest item if we exceed 20 items
    }
}

export function getMemory() {
    return memory;
}