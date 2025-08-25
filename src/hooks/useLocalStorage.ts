import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

export default function useLocalStorage<T>(key: string, init: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
    const [state, setState] = useState(() => {
        const value = localStorage.getItem(key)
        if (value) {
            try {
                return JSON.parse(value)
            } catch {
                console.error("Could not read localStorage with key " + key)
            }
        }
        return init
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(state))
    }, [state])

    return [state, setState]
}