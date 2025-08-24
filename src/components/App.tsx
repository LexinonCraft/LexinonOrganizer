import { useEffect, useState } from "react"
import { Contact } from "../logic"
import "../styles/App.css"
import Sidebar from "./Sidebar"
import ContactOverview from "./ContactOverview"
import DeleteModal from "./DeleteModal"
import ContactEditor from "./ContactEditor"

export default function App() {
    const [contacts, setContacts] = useState<Contact[]>(() => {
        let data = localStorage.getItem("contacts")
        if (data)
            return JSON.parse(data)
        else
            return []
    })
    const [selectedContact, setSelectedContact] = useState<Contact>()
    const [editing, setEditing] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const [isNewTest, setIsNewTest] = useState(false)

    useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts))
    }, [contacts])

    function addContact() {
        let newContact = new Contact()
        setContacts(oldContacts => [...oldContacts, newContact])
        setSelectedContact(newContact)
        setIsNewTest(true)
        setEditing(true)
    }
    function updateContact(newContact: Contact) {
        setContacts(oldContacts => {
            return oldContacts.map(oldContact => oldContact === selectedContact ? newContact : oldContact)
        })
        setSelectedContact(newContact)
    }
    function deleteContact() {
        setContacts(oldContacts => {
            return oldContacts.filter(contact => contact !== selectedContact)
        })
        setSelectedContact(undefined)
    }

    return (
        <div className="app-flex">
            <div className="app">
                <Sidebar addContact={addContact} selected={selectedContact} selectContact={contact => {setSelectedContact(contact); setEditing(false)}} contacts={contacts} />
                {contacts.length != 0 &&
                (editing ?
                    (selectedContact &&
                        <ContactEditor contact={selectedContact} isNew={isNewTest} saveAndQuit={contact => {updateContact(contact); setEditing(false)}} discardChanges={() => setEditing(false)} />
                    )
                :
                    <ContactOverview key={selectedContact ? selectedContact.uuid : "none"} contact={selectedContact} edit={() => {setEditing(true); setIsNewTest(false)}} handleDelete={() => setShowDeleteModal(true)} />
                )}
                {showDeleteModal &&
                    <DeleteModal name={selectedContact ? selectedContact.firstName + " " + selectedContact.lastName : ""} onConfirm={() => {deleteContact(); setShowDeleteModal(false)}} onCancel={() => setShowDeleteModal(false)} />
                }
            </div>
        </div>
    )
}

/*

## TODO

* refactor logic in App component
* when adding a new contact, only make it appear in the list after saving it
* vCard import/export
* profile pics
* prevent the user from saving a contact with empty name
* if the user leaves a field from the general section empty, display "n/a" in the contact overview

*/