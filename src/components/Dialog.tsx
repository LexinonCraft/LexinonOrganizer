import type { ReactNode } from "react"
import "../styles/Dialog.css"

interface Props {
    children?: ReactNode
    buttons: ReactNode
}

export default function Dialog({ children, buttons }: Props) {
    return (
        <>
            <div className="dialog-bg" />
            <div className="dialog">
                <div className="dialog-window">
                    {children}
                    <div className="dialog-buttons">
                        {buttons}
                    </div>
                </div>
            </div>
        </>
    )
}