import type { ReactNode } from "react"

interface Props<T> {
    name: string
    list: T[]
    entryClass: string
    displayEntry: (entry: T) => ReactNode
    onAdd: () => void
}

export default function ContactEditorCategory<T>({ name, list, entryClass, displayEntry, onAdd }: Props<T>) {
    return (
        <div className="cedit-section">
            <h3>{name}</h3>
            <div className="cedit-section-box">
                {list.length != 0 ?
                    list.map((entry, i) => <div className={entryClass + (i < list.length - 1 ? " cedit-entry-nb" : "")}>
                        {displayEntry(entry)}
                    </div>)
                :
                    <div className="cedit-noentries">No entries</div>
                }
            </div>
            <button className="btn" onClick={onAdd}>Add</button>
        </div>
    )
}