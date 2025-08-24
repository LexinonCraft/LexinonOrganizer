import { useState } from "react";
import { Address, addressTypes, EmailAddress, emailAddressTypes, PhoneNumber, phoneNumberTypes, SocialMediaName, Url, urlTypes, type AddressType, type Contact, type EmailAddressType, type PhoneNumberType, type UrlType } from "../logic";
import "../styles/ContactEditor.css"
import ContactEditorCategory from "./ContactEditorCategory";

interface Props {
    contact: Contact
    isNew: boolean
    saveAndQuit: (_: Contact) => void
    discardChanges: () => void
}

export default function ContactEditor({ contact, isNew, saveAndQuit, discardChanges }: Props) {
    const [tempContact, setTempContact] = useState(contact)

    function handleSubmit(e: any) {
        e.preventDefault()
    }

    return (
        <form className="cedit" onSubmit={handleSubmit}>
            <h2>{isNew ? "New" : "Edit"} contact</h2>
            <div className="cedit-section">
                <h3>General</h3>
                <div className="cedit-section-box">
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
            <ContactEditorCategory name="Phone numbers" list={tempContact.phoneNumbers} entryClass="cedit-simple-entry" displayEntry={phoneNumber => <>
                <select value={phoneNumber.phoneNumberType} onChange={e => setTempContact({...tempContact, phoneNumbers: tempContact.phoneNumbers.map(otherPhoneNumber => phoneNumber == otherPhoneNumber ? {...phoneNumber, phoneNumberType: e.target.value as PhoneNumberType} : otherPhoneNumber)})}>
                    {Object.keys(phoneNumberTypes).map(phoneNumberType =>
                        <option key={phoneNumberType} value={phoneNumberType}>{phoneNumberTypes[phoneNumberType]}</option>
                    )}
                </select>
                <input type="text" placeholder="123456789" value={phoneNumber.phoneNumber} onChange={e => setTempContact({...tempContact, phoneNumbers: tempContact.phoneNumbers.map(otherPhoneNumber => phoneNumber == otherPhoneNumber ? {...phoneNumber, phoneNumber: e.target.value} : otherPhoneNumber)})} />
                <button className="btn btn-red" onClick={() => setTempContact({...tempContact, phoneNumbers: tempContact.phoneNumbers.filter(otherPhoneNumber => phoneNumber != otherPhoneNumber)})}>Delete</button>
            </>} onAdd={() => setTempContact({...tempContact, phoneNumbers: [...tempContact.phoneNumbers, new PhoneNumber()]})} />
            <ContactEditorCategory name="Email addresses" list={tempContact.emailAddresses} entryClass="cedit-simple-entry" displayEntry={emailAddress => <>
                <select value={emailAddress.emailAddressType} onChange={e => setTempContact({...tempContact, emailAddresses: tempContact.emailAddresses.map(otherEmailAddress => emailAddress == otherEmailAddress ? {...emailAddress, emailAddressType: e.target.value as EmailAddressType} : otherEmailAddress)})}>
                    {Object.keys(emailAddressTypes).map(emailAddressType =>
                        <option key={emailAddressType} value={emailAddressType}>{emailAddressTypes[emailAddressType]}</option>
                    )}
                </select>
                <input type="text" placeholder="pre.sur@email.com" value={emailAddress.emailAddress} onChange={e => setTempContact({...tempContact, emailAddresses: tempContact.emailAddresses.map(otherEmailAddress => emailAddress == otherEmailAddress ? {...emailAddress, emailAddress: e.target.value} : otherEmailAddress)})} />
                <button className="btn btn-red" onClick={() => setTempContact({...tempContact, emailAddresses: tempContact.emailAddresses.filter(otherEmailAddress => emailAddress != otherEmailAddress)})}>Delete</button>
            </>} onAdd={() => setTempContact({...tempContact, emailAddresses: [...tempContact.emailAddresses, new EmailAddress()]})} />
            <ContactEditorCategory name="URLs" list={tempContact.urls} entryClass="cedit-simple-entry" displayEntry={url => <>
                <select value={url.urlType} onChange={e => setTempContact({...tempContact, urls: tempContact.urls.map(otherUrl => url == otherUrl ? {...url, urlType: e.target.value as UrlType} : otherUrl)})}>
                    {Object.keys(urlTypes).map(urlType =>
                        <option key={urlType} value={urlType}>{urlTypes[urlType]}</option>
                    )}
                </select>
                <input type="text" placeholder="www.example.com" value={url.url} onChange={e => setTempContact({...tempContact, urls: tempContact.urls.map(otherUrl => url == otherUrl ? {...url, url: e.target.value} : otherUrl)})} />
                <button className="btn btn-red" onClick={() => setTempContact({...tempContact, urls: tempContact.urls.filter(otherUrl => url != otherUrl)})}>Delete</button>
            </>} onAdd={() => setTempContact({...tempContact, urls: [...tempContact.urls, new Url()]})} />
            <ContactEditorCategory name="Addresses" list={tempContact.address} entryClass="cedit-address-entry" displayEntry={address => <>
                <div className="cedit-address-fields">
                    <label htmlFor={"cedit-address-type-" + address.uuid}>Type</label>
                    <select id={"cedit-address-type-" + address.uuid} value={address.addressType} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, addressType: e.target.value as AddressType} : otherAddress)})}>
                        {Object.keys(addressTypes).map(addressType =>
                            <option key={addressType} value={addressType}>{addressTypes[addressType]}</option>
                        )}
                    </select>
                    <label htmlFor={"cedit-address-street-" + address.uuid}>Street</label>
                    <input id={"cedit-address-street-" + address.uuid} type="text" placeholder="Herrenstein" value={address.street} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, street: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-housenumber-" + address.uuid}>House number</label>
                    <input id={"cedit-address-housenumber-" + address.uuid} type="text" placeholder="11" value={address.houseNumber} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, houseNumber: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-extension-" + address.uuid}>Address extension</label>
                    <input id={"cedit-address-extension-" + address.uuid} type="text" placeholder="Right house" value={address.addressExtension} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, addressExtension: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-zip-" + address.uuid}>Zip code</label>
                    <input id={"cedit-address-zip-" + address.uuid} type="text" placeholder="48317" value={address.zipCode} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, zipCode: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-city-" + address.uuid}>City</label>
                    <input id={"cedit-address-city-" + address.uuid} type="text" placeholder="Drensteinfurt" value={address.city} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, city: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-region-" + address.uuid}>Region</label>
                    <input id={"cedit-address-region-" + address.uuid} type="text" placeholder="Nordrhein-Westfalen" value={address.region} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, region: e.target.value} : otherAddress)})} />
                    <label htmlFor={"cedit-address-country-" + address.uuid}>Country</label>
                    <input id={"cedit-address-country-" + address.uuid} type="text" placeholder="Germany" value={address.country} onChange={e => setTempContact({...tempContact, address: tempContact.address.map(otherAddress => address == otherAddress ? {...address, country: e.target.value} : otherAddress)})} />
                </div>
                <div className="cedit-address-delete">
                    <button className="btn btn-red" onClick={() => setTempContact({...tempContact, address: tempContact.address.filter(otherAddress => address != otherAddress)})}>Delete</button>
                </div>
            </>} onAdd={() => setTempContact({...tempContact, address: [...tempContact.address, new Address()]})} />
            <ContactEditorCategory name="Social media" list={tempContact.socialMediaNames} entryClass="cedit-simple-entry" displayEntry={socialMediaName => <>
                <input type="text" placeholder="Bluesky" value={socialMediaName.platform} onChange={e => setTempContact({...tempContact, socialMediaNames: tempContact.socialMediaNames.map(otherSocialMediaName => socialMediaName == otherSocialMediaName ? {...socialMediaName, platform: e.target.value} : otherSocialMediaName)})} />
                <input type="text" placeholder="@lexinon.bsky.social" value={socialMediaName.name} onChange={e => setTempContact({...tempContact, socialMediaNames: tempContact.socialMediaNames.map(otherSocialMediaName => socialMediaName == otherSocialMediaName ? {...socialMediaName, name: e.target.value} : otherSocialMediaName)})} />
                <button className="btn btn-red" onClick={() => setTempContact({...tempContact, socialMediaNames: tempContact.socialMediaNames.filter(otherSocialMediaName => socialMediaName != otherSocialMediaName)})}>Delete</button>
            </>} onAdd={() => setTempContact({...tempContact, socialMediaNames: [...tempContact.socialMediaNames, new SocialMediaName()]})} />
            <div className="cedit-actions">
                <button className="btn" onClick={() => saveAndQuit(tempContact)}>Save and quit</button>
                <button className="btn btn-red" onClick={discardChanges}>Discard changes</button>
            </div>
        </form>
    )
}