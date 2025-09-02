import type { Contact } from "../logic";
import '../styles/ContactCard.css'

interface Props {
    contact: Contact
    selected: boolean
    onClick: () => void
}

export default function ContactCard({ contact, selected, onClick }: Props) {
    return (
        <div className="ccard" onClick={onClick}>
            <div className={"ccard-inner" + (selected ? " ccard-selected" : "")}>
                <div className="ccard-pic-box">
                    {contact.profilePicture ?
                        <img className="ccard-pic" src={contact.profilePicture} />
                    :
                        <div className="ccard-pic" />
                    }
                </div>
                <div className="ccard-details">
                        <p className="ccard-name">{contact.firstName} {contact.lastName}</p>
                        <p className="ccard-note">{contact.note.length >= 25 ? contact.note.substring(0, 23) + "..." : contact.note}</p>
                    </div>
            </div>
        </div>
    )
}