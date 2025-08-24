import type { Contact } from "../logic"
import "../styles/Sidebar.css"
import ContactCard from "./ContactCard"

interface Props {
    contacts: Contact[]
    selected: Contact | undefined
    selectContact: (_: Contact) => void
    addContact: () => void
}

export default function({ contacts, selected, selectContact, addContact }: Props) {
    return (
        <div className="sidebar">
            <div className="sidebar-top">
                <h1 className="sidebar-title">Contacts</h1>
                <button className="btn" onClick={addContact}>Add</button>
            </div>
            <div className="sidebar-list">
                <div className="sidebar-list-inner">
                    {contacts.length == 0 && <div className="sidebar-list-nothing">
                        Click on "Add" to add a contact
                    </div>}
                    {contacts.map(contact => <ContactCard selected={selected === contact} onClick={() => selectContact(contact)} key={contact.uuid} contact={contact} />)}
                </div>
            </div>
        </div>
    )
}