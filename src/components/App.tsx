import { useState } from "react"
import { addressNotEmpty, Contact } from "../logic"
import "../styles/App.css"
import Sidebar from "./Sidebar"
import ContactOverview from "./ContactOverview"
import ContactEditor from "./ContactEditor"
import Dialog from "./Dialog"
import useLocalStorage from "../hooks/useLocalStorage"
import ImportDialog from "./ImportDialog"

export default function App() {
    const [contacts, setContacts] = useLocalStorage<Contact[]>("CONTACTS", [])
    const [selectedContact, setSelectedContact] = useState<Contact>()
    const [isEditing, setIsEditing] = useState(false)
    const [isNew, setIsNew] = useState(false)
    const [showDiscardDialog, setShowDiscardDialog] = useState(false)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [showNameWarning, setShowNameWarning] = useState(false)
    const [afterDiscard, setAfterDiscard] = useState<((_: boolean) => void)>()
    const [importDialog, setImportDialog] = useState<(_: (_: Contact) => Contact) => void>()

    function requestCloseEditor(): Promise<boolean> {
        return new Promise((resolve, _) => {
            if (isEditing) {
                setAfterDiscard(() => resolve)
                setShowDiscardDialog(true)
            }
            else
                resolve(true)
        })
    }

    async function onAdd() {
        if (!(await requestCloseEditor()))
            return

        setSelectedContact(new Contact())
        setIsEditing(true)
        setIsNew(true)
    }

    async function onSelect(contact: Contact) {
        if (!(await requestCloseEditor()))
            return

        setSelectedContact(contact)
        setIsEditing(false)
        setIsNew(false)
    }

    function onEdit() {
        setIsEditing(true)
    }

    function onSaveAndQuit(contact: Contact) {
        if (contact.firstName.trim().length == 0 && contact.lastName.trim().length == 0) {
            setShowNameWarning(true)
            return
        }

        const contactCopy = contact

        contactCopy.phoneNumbers = contactCopy.phoneNumbers.filter(phoneNumber => phoneNumber.phoneNumber.trim().length != 0)
        contactCopy.emailAddresses = contactCopy.emailAddresses.filter(emailAddress => emailAddress.emailAddress.trim().length != 0)
        contactCopy.urls = contactCopy.urls.filter(url => url.url.trim().length != 0)
        contactCopy.address = contactCopy.address.filter(address => addressNotEmpty(address))
        contactCopy.socialMediaNames = contactCopy.socialMediaNames.filter(socialMediaName => socialMediaName.name.trim().length != 0)
        contactCopy.socialMediaNames = contactCopy.socialMediaNames.map(socialMediaName => socialMediaName.platform.trim().length != 0 ? socialMediaName : {...socialMediaName, platform: "Unknown"})

        if (isNew) {
            if (selectedContact)
                setContacts(oldContacts => [...oldContacts, contactCopy])
            setIsNew(false)
        } else {
            if (selectedContact)
                setContacts(oldContacts => oldContacts.map(other => selectedContact == other ? contactCopy : other))
        }
        setSelectedContact(contactCopy)
        setIsEditing(false)
    }

    function onDiscardChanges() {
        setShowDiscardDialog(true)
    }

    function onDelete() {
        setShowDeleteDialog(true)
    }

    function onConfirmDiscard() {
        setShowDiscardDialog(false)
        setIsEditing(false)
        if (isNew) {
            setSelectedContact(undefined)
            setIsNew(false)
        }
        if (afterDiscard) {
            afterDiscard(true)
            setAfterDiscard(undefined)
        }
    }

    function onCancelDiscard() {
        setShowDiscardDialog(false)
        if (afterDiscard) {
            afterDiscard(false)
            setAfterDiscard(undefined)
        }
    }

    function onConfirmDelete() {
        setContacts(oldContacts => oldContacts.filter(other => selectedContact != other))
        setSelectedContact(undefined)
        setShowDeleteDialog(false)
    }

    function onCancelDelete() {
        setShowDeleteDialog(false)
    }

    function onOkayNameWarning() {
        setShowNameWarning(false)
    }

    function onCloseOverview() {
        setSelectedContact(undefined)
    }

    return (
        <div className="app-flex">
            <div className="app">
                <Sidebar addContact={onAdd} selected={selectedContact} selectContact={onSelect} contacts={contacts} showNewContact={isNew} />
                <main key={selectedContact?.uuid} className="app-main">
                    {selectedContact ?
                        (isEditing ?
                            <ContactEditor contact={selectedContact} isNew={isNew} saveAndQuit={onSaveAndQuit} setImportDialog={importDialog => setImportDialog(() => importDialog)} discardChanges={onDiscardChanges} />
                        :
                            <ContactOverview contact={selectedContact} edit={onEdit} handleDelete={onDelete} onClose={onCloseOverview} />
                        )
                    :
                        (contacts.length != 0 &&
                            <div className="app-selectmsg">Select a contact on the left to display it</div>
                        )
                    }
                </main>
                {showDiscardDialog &&
                    <Dialog buttons={<>
                        <button className="btn btn-red" onClick={onConfirmDiscard}>Confirm</button>
                        <button className="btn" onClick={onCancelDiscard}>Cancel</button>
                    </>}>
                        <p className="no-select">When you close the editor without saving, your changes and additions will be lost!</p>
                    </Dialog>
                }
                {showDeleteDialog &&
                    <Dialog buttons={<>
                        <button className="btn btn-red" onClick={onConfirmDelete}>Confirm</button>
                        <button className="btn" onClick={onCancelDelete}>Cancel</button>
                    </>}>
                        <p className="no-select">Are you sure you really want do delete <strong>{selectedContact?.firstName} {selectedContact?.lastName}</strong>? This action cannot be undone!</p>
                    </Dialog>
                }
                {showNameWarning &&
                    <Dialog buttons={
                        <button className="btn" onClick={onOkayNameWarning}>Okay</button>
                    }>
                        <p className="no-select">The contact's name may not be empty.</p>
                    </Dialog>
                }
                {importDialog &&
                    <ImportDialog updateContact={importDialog} onCancel={() => setImportDialog(undefined)} />
                }
            </div>
        </div>
    )
}

/*

## TODO

* vCard import/export
* make the app mobile-friendly
* filter/sort function
* URL routing
* compress profile pictures

*/