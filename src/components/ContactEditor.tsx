import { useState } from "react";
import { Address, addressTypes, EmailAddress, emailAddressTypes, PhoneNumber, phoneNumberTypes, SocialMediaName, Url, urlTypes, type AddressType, type Contact, type EmailAddressType, type PhoneNumberType, type UrlType } from "../logic";
import "../styles/ContactEditor.css"
import ContactEditorCategory from "./ContactEditorCategory";

interface Props {
    contact: Contact
    isNew: boolean
    saveAndQuit: (_: Contact) => void
    setImportDialog: (_: (_: (_: Contact) => Contact) => void) => void
    discardChanges: () => void
}

export default function ContactEditor({ contact, isNew, saveAndQuit, setImportDialog, discardChanges }: Props) {
    const [tempContact, setTempContact] = useState(contact)

    function handleSubmit(e: any) {
        e.preventDefault()
    }

    function onChangeProfilePicture() {
        const fileUpload = document.createElement("input")
        fileUpload.type = "file"
        fileUpload.accept = "image/*"
        fileUpload.onchange = () => {
            if (!fileUpload.files || !fileUpload.files[0])
                return
            const reader = new FileReader()
            reader.onload = () => setTempContact({...tempContact, profilePicture: reader.result as string})
            reader.readAsDataURL(fileUpload.files[0])
        }
        fileUpload.click()
    }

    return (
        <form className="cedit" onSubmit={handleSubmit}>
            <h2>{isNew ? "New" : "Edit"} contact</h2>
            <div className="cedit-section">
                <h3>General</h3>
                <div className="cedit-section-box">
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label>Profile Picture</label>
                        <div className="cedit-pic-bar">
                            {tempContact.profilePicture ?
                                <img className="cedit-pic" src={tempContact.profilePicture} />
                            :
                                <div className="cedit-pic" />
                            }
                            <button className="btn" onClick={onChangeProfilePicture}>Change</button>
                            <button className="btn btn-red" onClick={() => setTempContact({...tempContact, profilePicture: undefined})}>Delete</button>
                        </div>
                    </div>
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label htmlFor="cedit-firstname">First name</label><input id="cedit-firstname" type="text" placeholder="Max" value={tempContact.firstName} onChange={e => setTempContact({...tempContact, firstName: e.target.value})} />
                    </div>
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label htmlFor="cedit-lastname">Last name</label><input id="cedit-lastname" type="text" placeholder="Mustermann" value={tempContact.lastName} onChange={e => setTempContact({...tempContact, lastName: e.target.value})} />
                    </div>
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label htmlFor="cedit-group">Group</label><input id="cedit-group" type="text" placeholder="Work" value={tempContact.group} onChange={e => setTempContact({...tempContact, group: e.target.value})} />
                    </div>
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label htmlFor="cedit-pronouns">Pronouns</label><input id="cedit-pronouns" type="text" placeholder="they/them" value={tempContact.pronouns} onChange={e => setTempContact({...tempContact, pronouns: e.target.value})} />
                    </div>
                    <div className="cedit-general-entry cedit-entry-nb">
                        <label htmlFor="cedit-birthday">Birthday</label><input id="cedit-birthday" type="text" placeholder="01/01/2000" value={tempContact.birthday} onChange={e => setTempContact({...tempContact, birthday: e.target.value})} />
                    </div>
                    <div className="cedit-general-entry cedit-general-entry-note">
                        <label htmlFor="cedit-note">Note</label><br />
                        <textarea id="cedit-note" placeholder="Owes me 20€" value={tempContact.note} onChange={e => setTempContact({...tempContact, note: e.target.value})} />
                    </div>
                </div>
            </div>
            <ContactEditorCategory name="Phone numbers" list={tempContact.phoneNumbers} setList={phoneNumbers => setTempContact({...tempContact, phoneNumbers: phoneNumbers})} entryClass="cedit-simple-entry" displayEntry={(phoneNumber, setPhoneNumber, deletePhoneNumber) => <>
                <select value={phoneNumber.phoneNumberType} onChange={e => setPhoneNumber({...phoneNumber, phoneNumberType: e.target.value as PhoneNumberType})}>
                    {Object.keys(phoneNumberTypes).map(phoneNumberType =>
                        <option key={phoneNumberType} value={phoneNumberType}>{phoneNumberTypes[phoneNumberType]}</option>
                    )}
                </select>
                <input type="text" placeholder="123456789" value={phoneNumber.phoneNumber} onChange={e => setPhoneNumber({...phoneNumber, phoneNumber: e.target.value})} />
                <button className="btn btn-red" onClick={deletePhoneNumber}>Delete</button>
            </>} newInstance={() => new PhoneNumber()} />
            <ContactEditorCategory name="Email addresses" list={tempContact.emailAddresses} setList={emailAddresses => setTempContact({...tempContact, emailAddresses: emailAddresses})} entryClass="cedit-simple-entry" displayEntry={(emailAddress, setEmailAddress, deleteEmailAddress) => <>
                <select value={emailAddress.emailAddressType} onChange={e => setEmailAddress({...emailAddress, emailAddressType: e.target.value as EmailAddressType})}>
                    {Object.keys(emailAddressTypes).map(emailAddressType =>
                        <option key={emailAddressType} value={emailAddressType}>{emailAddressTypes[emailAddressType]}</option>
                    )}
                </select>
                <input type="text" placeholder="pre.sur@email.com" value={emailAddress.emailAddress} onChange={e => setEmailAddress({...emailAddress, emailAddress: e.target.value})} />
                <button className="btn btn-red" onClick={deleteEmailAddress}>Delete</button>
            </>} newInstance={() => new EmailAddress()} />
            <ContactEditorCategory name="URLs" list={tempContact.urls} setList={urls => setTempContact({...tempContact, urls: urls})} entryClass="cedit-simple-entry" displayEntry={(url, setUrl, deleteUrl) => <>
                <select value={url.urlType} onChange={e => setUrl({...url, urlType: e.target.value as UrlType})}>
                    {Object.keys(urlTypes).map(urlType =>
                        <option key={urlType} value={urlType}>{urlTypes[urlType]}</option>
                    )}
                </select>
                <input type="text" placeholder="www.example.com" value={url.url} onChange={e => setUrl({...url, url: e.target.value})} />
                <button className="btn btn-red" onClick={deleteUrl}>Delete</button>
            </>} newInstance={() => new Url()} />
            <ContactEditorCategory name="Addresses" list={tempContact.address} setList={addresses => setTempContact({...tempContact, address: addresses})} entryClass="cedit-address-entry" displayEntry={(address, setAddress, deleteAddress) => <>
                <div className="cedit-address-fields">
                    <label htmlFor={"cedit-address-type-" + address.uuid}>Type</label>
                    <select id={"cedit-address-type-" + address.uuid} value={address.addressType} onChange={e => setAddress({...address, addressType: e.target.value as AddressType})}>
                        {Object.keys(addressTypes).map(addressType =>
                            <option key={addressType} value={addressType}>{addressTypes[addressType]}</option>
                        )}
                    </select>
                    <label htmlFor={"cedit-address-street-" + address.uuid}>Street</label>
                    <input id={"cedit-address-street-" + address.uuid} type="text" placeholder="Herrenstein" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} />
                    <label htmlFor={"cedit-address-housenumber-" + address.uuid}>House number</label>
                    <input id={"cedit-address-housenumber-" + address.uuid} type="text" placeholder="11" value={address.houseNumber} onChange={e => setAddress({...address, houseNumber: e.target.value})} />
                    <label htmlFor={"cedit-address-extension-" + address.uuid}>Address extension</label>
                    <input id={"cedit-address-extension-" + address.uuid} type="text" placeholder="Right house" value={address.addressExtension} onChange={e => setAddress({...address, addressExtension: e.target.value})} />
                    <label htmlFor={"cedit-address-zip-" + address.uuid}>Zip code</label>
                    <input id={"cedit-address-zip-" + address.uuid} type="text" placeholder="48317" value={address.zipCode} onChange={e => setAddress({...address, zipCode: e.target.value})} />
                    <label htmlFor={"cedit-address-city-" + address.uuid}>City</label>
                    <input id={"cedit-address-city-" + address.uuid} type="text" placeholder="Drensteinfurt" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                    <label htmlFor={"cedit-address-region-" + address.uuid}>Region</label>
                    <input id={"cedit-address-region-" + address.uuid} type="text" placeholder="Nordrhein-Westfalen" value={address.region} onChange={e => setAddress({...address, region: e.target.value})} />
                    <label htmlFor={"cedit-address-country-" + address.uuid}>Country</label>
                    <input id={"cedit-address-country-" + address.uuid} type="text" placeholder="Germany" value={address.country} onChange={e => setAddress({...address, country: e.target.value})} />
                </div>
                <div className="cedit-address-delete">
                    <button className="btn btn-red" onClick={deleteAddress}>Delete</button>
                </div>
            </>} newInstance={() => new Address()} />
            <ContactEditorCategory name="Social media" list={tempContact.socialMediaNames} setList={socialMediaNames => setTempContact({...tempContact, socialMediaNames: socialMediaNames})} entryClass="cedit-simple-entry" displayEntry={(socialMediaName, setSocialMediaName, deleteSocialMediaName) => <>
                <input type="text" placeholder="Bluesky" value={socialMediaName.platform} onChange={e => setSocialMediaName({...socialMediaName, platform: e.target.value})} />
                <input type="text" placeholder="@lexinon.bsky.social" value={socialMediaName.name} onChange={e => setSocialMediaName({...socialMediaName, name: e.target.value})} />
                <button className="btn btn-red" onClick={deleteSocialMediaName}>Delete</button>
            </>} newInstance={() => new SocialMediaName()} />
            <div className="cedit-actions">
                <button className="btn" onClick={() => saveAndQuit(tempContact)}>Save and quit</button>
                {/*<button className="btn" onClick={() => setImportDialog(contactFun => setTempContact(oldContact => contactFun(oldContact)))}>Import vCard</button>*/}
                <button className="btn btn-red" onClick={discardChanges}>Discard changes</button>
            </div>
        </form>
    )
}