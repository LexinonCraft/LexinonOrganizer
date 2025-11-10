import type { Contact } from "../logic";
import Dialog from "./Dialog";

interface Props {
    updateContact: (_: (_: Contact) => Contact) => void
    onCancel: () => void
}

export default function ImportDialog({ updateContact, onCancel }: Props) {
    return (
        <>
            <Dialog buttons={<>
                <button className="btn btn-gray">Continue</button>
                <button className="btn btn-red" onClick={onCancel}>Cancel</button>
            </>}>
                <p className="no-select">
                    Upload a .vcf or .vcard file to import a contact.
                </p>
                <input type="file" accept="text/vcard" />
            </Dialog>
        </>
    )
}