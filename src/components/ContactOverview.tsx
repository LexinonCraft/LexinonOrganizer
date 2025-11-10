import { addressTypes, emailAddressTypes, phoneNumberTypes, urlTypes, type Contact, exportContact } from "../logic"
import "../styles/ContactOverview.css"
import ContactOverviewCategory from "./ContactOverviewCategory"

function makeOptional(value: string) {
    if (value.trim().length == 0)
        return <i>N/A</i>
    else
        return value
}

interface Props {
    contact: Contact | undefined
    edit: () => void
    handleDelete: () => void
    onClose: () => void
}

export default function ContactOverview({ contact, edit, handleDelete, onClose }: Props) {
    return (
        <div className="coverw">
            {contact ?
                <>
                    <div className="coverw-general">
                        <div className="coverw-pic-box">
                            {contact.profilePicture ?
                                <img className="coverw-pic" src={contact.profilePicture} />
                            :
                                <div className="coverw-pic" />
                            }
                        </div>
                        <div className="coverw-name">{contact.firstName} {contact.lastName}</div>
                        <div className="coverw-general-other">
                            <div className="coverw-general-other-other">
                                <div className="coverw-general-other-other-entry">
                                    <strong className="no-select">Group</strong> <span>{makeOptional(contact.group)}</span>
                                </div>
                                <div className="coverw-general-other-other-entry">
                                    <strong className="no-select">Pronouns</strong> <span>{makeOptional(contact.pronouns)}</span>
                                </div>
                                <div className="coverw-general-other-other-entry">
                                    <strong className="no-select">Birthday</strong> <span>{makeOptional(contact.birthday)}</span>
                                </div>
                            </div>
                            <div className="coverw-general-other-note">
                                <strong className="no-select">Note</strong>
                                <p>
                                    {makeOptional(contact.note)}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="coverw-more">
                        <ContactOverviewCategory name="Phone numbers" list={contact.phoneNumbers} displayEntry={phoneNumber => <>
                            <strong className="no-select">{phoneNumberTypes[phoneNumber.phoneNumberType]}</strong>
                            <span>{phoneNumber.phoneNumber}</span>
                        </>} />
                        <ContactOverviewCategory name="Email addresses" list={contact.emailAddresses} displayEntry={emailAddresss => <>
                            <strong className="no-select">{emailAddressTypes[emailAddresss.emailAddressType]}</strong>
                            <span>{emailAddresss.emailAddress}</span>
                        </>} />
                        <ContactOverviewCategory name="URLs" list={contact.urls} displayEntry={url => <>
                            <strong className="no-select">{urlTypes[url.urlType]}</strong>
                            <span>{url.url}</span>
                        </>} />
                        <ContactOverviewCategory name="Addresses" list={contact.address} displayEntry={address => <>
                            <strong className="no-select">{addressTypes[address.addressType]}</strong>
                            <span>{address.street} {address.houseNumber}</span>
                            <span>{address.addressExtension}</span>
                            <span>{address.zipCode} {address.city}</span>
                            <span>{address.region} {address.country}</span>
                        </>} />
                        <ContactOverviewCategory name="Social media" list={contact.socialMediaNames} displayEntry={socialMediaName => <>
                            <strong className="no-select">{socialMediaName.platform}</strong>
                            <span>{socialMediaName.name}</span>
                        </>} />
                    </div>
                    <div className="coverw-actions">
                        <button className="btn" onClick={edit}>Edit</button>
                        <button className="btn" onClick={() => exportContact(contact)}>Export as vCard</button>
                        <button className="btn btn-red" onClick={handleDelete}>Delete</button>
                        <button className="btn coverw-close" onClick={onClose}>Close</button>
                    </div>
                </>
            :
                <div className="coverw-nothing">Select a contact on the left to display it</div>
            }
        </div>
    )
}