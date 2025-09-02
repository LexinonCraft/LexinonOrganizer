import type { ReactNode } from "react"
import "../styles/ContactOverviewCategory.css"

interface Props<T> {
    name: string
    list: T[]
    displayEntry: (_ : T) => ReactNode
}

export default function ContactOverviewCategory<T extends {uuid: string}>({ name, list, displayEntry}: Props<T>) {
    return (
        list.length != 0 &&
        <div className="coverw-cat">
            <h3 className="no-select">{name}</h3>
            <div className="coverw-cat-box">
                {list.map((entry, i) => <div key={entry.uuid} className={"coverw-cat-entry" + (i + 1 < list.length ? " coverw-cat-entry-nb" : "")}>
                    {displayEntry(entry)}
                </div>)}
            </div>
        </div>
    )
}