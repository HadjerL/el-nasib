// hooks/useSelections.ts
import { useState } from "react"

export function useSelections(
    initialSelections: { id: string; name: string }[] = [],
    excludeIds: string[] = []
) {
    const [selections, setSelections] = useState(initialSelections)

    const addSelection = (id: string, name: string) => {
        if (!selections.some(selection => selection.id === id) && !excludeIds.includes(id)) {
            setSelections([...selections, { id, name }])
        }
    }

    const removeSelection = (id: string) => {
        setSelections(selections.filter(selection => selection.id !== id))
    }

    const getAvailableOptions = (allOptions: { id: string; name: string }[]) => {
        return allOptions.filter(
            option => !selections.some(s => s.id === option.id) && !excludeIds.includes(option.id)
        )
    }

    return {
        selections,
        addSelection,
        removeSelection,
        setSelections,
        getAvailableOptions
    }
}