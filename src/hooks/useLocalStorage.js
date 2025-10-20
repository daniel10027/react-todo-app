import { useEffect, useState } from "react";

/**
 * Hook générique de persistance dans localStorage.
 * - key: string
 * - initialValue: any
 */
export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignorer les erreurs de quota/serialisation
        }
    }, [key, value]);

    return [value, setValue];
}
