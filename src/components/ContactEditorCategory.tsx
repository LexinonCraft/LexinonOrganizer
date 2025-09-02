import type { ReactNode } from "react"

interface Props<T> {
    name: string
    list: T[]
    setList: (_: T[]) => void
    entryClass: string
    displayEntry: (entry: T, setEntry: (_: T) => void, deleteEntry: () => void) => ReactNode
    newInstance: () => T
}

export default function ContactEditorCategory<T extends {uuid: string}>({ name, list, setList, entryClass, displayEntry, newInstance }: Props<T>) {
    return (
        <div className="cedit-section">
            <h3>{name}</h3>
            <div className="cedit-section-box">
                {list.length != 0 ?
                    list.map((entry, i) => <div key={entry.uuid} className={entryClass + (i < list.length - 1 ? " cedit-entry-nb" : "")}>
                        {displayEntry(entry, newEntry => setList(list.map(other => entry == other ? newEntry : other)), () => setList(list.filter(other => entry != other)))}
                    </div>)
                :
                    <div className="cedit-noentries">No entries</div>
                }
            </div>
            <button className="btn" onClick={() => setList([...list, newInstance()])}>Add</button>
        </div>
    )
}