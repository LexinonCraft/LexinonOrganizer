import "../styles/DeleteModal.css"

interface Props {
    name: string
    onConfirm: () => void
    onCancel: () => void
}

export default function DeleteModal({ name, onConfirm, onCancel }: Props) {
    return (
        <>
            <div className="dmodal-bg" />
            <div className="dmodal">
                <div className="dmodal-window">
                    <p className="dmodal-message">
                        Are you sure you want to delete <strong>{name}</strong>? This cannot be undone!
                    </p>
                    <div className="dmodal-buttons">
                        <button className="btn btn-red" onClick={onConfirm}>Confirm</button>
                        <button className="btn" onClick={onCancel}>Cancel</button>
                    </div>
                </div>
            </div>
        </>
    )
}