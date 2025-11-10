import { Contact } from "../logic"
import "../styles/Sidebar.css"
import ContactCard from "./ContactCard"

interface Props {
    contacts: Contact[]
    selected: Contact | undefined
    selectContact: (_: Contact) => void
    addContact: () => void
    showNewContact: boolean
}

const NEW_CONTACT = (() => {
    const contact = new Contact()
    contact.firstName = "New contact"
    return contact
})()

export default function({ contacts, selected, selectContact, addContact, showNewContact }: Props) {
    return (
        <nav className={"sidebar" + (selected ? "" : " sidebar-show")}>
            <div className="sidebar-top">
                <h1 className="sidebar-title">Contacts</h1>
                <button className="btn" onClick={addContact}>Add</button>
            </div>
            <div className="sidebar-list">
                <div className="sidebar-list-inner">
                    {contacts.length == 0 && !showNewContact && <div className="sidebar-list-nothing">
                        Click on "Add" to add a contact
                    </div>}
                    {contacts.map(contact => <ContactCard selected={selected === contact} onClick={() => selectContact(contact)} key={contact.uuid} contact={contact} />)}
                    {showNewContact && <ContactCard selected key="new" onClick={() => {}} contact={NEW_CONTACT} />}
                </div>
            </div>
        </nav>
    )
}