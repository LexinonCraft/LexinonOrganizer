import { Address, EmailAddress, PhoneNumber, SocialMediaName, Url, type AddressType, type Contact, type EmailAddressType, type PhoneNumberType, type UrlType } from "../logic"

interface Props {
    contact: Contact
    updateContact: (_: Contact) => void
    deleteContact: () => void
}

export default function OldContactEditor({ contact, updateContact, deleteContact }: Props) {
    function handleSubmit(e: any) {
        e.preventDefault()
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h3>General information</h3>
                <label htmlFor="econt-firstname">First name:</label>
                <input type="text" id="econt-firstname" onChange={e => updateContact({...contact, firstName: e.target.value})} placeholder="Max" value={contact.firstName} /><br />
                <label htmlFor="econt-lastname">Last name:</label>
                <input type="text" id="econt-lastname" onChange={e => updateContact({...contact, lastName: e.target.value})} placeholder="Mustermann" value={contact.lastName} /><br />
                <label htmlFor="econt-notes">Notes:</label>
                <textarea id="econt-notes" onChange={e => updateContact({...contact, note: e.target.value})} placeholder="Owes me 20€" value={contact.note} />< br/>
                <label htmlFor="econt-group">Group:</label>
                <input type="text" id="econt-group" onChange={e => updateContact({...contact, group: e.target.value})} placeholder="Work" value={contact.group} /><br />
                <label htmlFor="econt-pronouns">Pronouns:</label>
                <input type="text" id="econt-pronouns" onChange={e => updateContact({...contact, pronouns: e.target.value})} placeholder="they/them" value={contact.pronouns} /><br />
                <label htmlFor="econt-birthday">Birthday:</label>
                <input type="text" id="econt-birthday" onChange={e => updateContact({...contact, birthday: e.target.value})} placeholder="05.07.2006" value={contact.birthday} />

                <h3>Phone numbers</h3>
                <ul>
                    {contact.phoneNumbers.map(phoneNumber => <>
                        <li key={phoneNumber.uuid}>
                            <select onChange={e => updateContact({...contact, phoneNumbers: contact.phoneNumbers.map(otherPhoneNumber => otherPhoneNumber === phoneNumber ? {...phoneNumber, phoneNumberType: e.target.value as PhoneNumberType} : otherPhoneNumber)})}
                                value={phoneNumber.phoneNumberType}>
                                <option value="MOBILE">Mobile</option>
                                <option value="PRIVATE">Private</option>
                                <option value="WORK">Work</option>
                                <option value="FAX PRIVATE">Fax Private</option>
                                <option value="FAX WORK">Fax Work</option>
                                <option value="OTHER">Other</option>
                            </select>
                            <input type="text" onChange={e => updateContact({...contact, phoneNumbers: contact.phoneNumbers.map(otherPhoneNumber => otherPhoneNumber === phoneNumber ? {...phoneNumber, phoneNumber: e.target.value} : otherPhoneNumber)})}
                                placeholder="123456789" value={phoneNumber.phoneNumber} />
                            <button onClick={_ => updateContact({...contact, phoneNumbers: contact.phoneNumbers.filter(otherPhoneNumber => otherPhoneNumber !== phoneNumber)})}>Remove</button>
                        </li>
                    </>)}
                </ul>
                <button onClick={_ => updateContact({...contact, phoneNumbers: [...contact.phoneNumbers, new PhoneNumber()]})}>Add phone number</button>

                <h3>Email addresses</h3>
                <ul>
                    {contact.emailAddresses.map(emailAddress => <>
                        <li key={emailAddress.uuid}>
                            <select onChange={e => updateContact({...contact, emailAddresses: contact.emailAddresses.map(otherEmailAddress => otherEmailAddress === emailAddress ? {...emailAddress, emailAddressType: e.target.value as EmailAddressType} : otherEmailAddress)})}
                                value={emailAddress.emailAddressType}>
                                <option value="PRIVATE">Private</option>
                                <option value="WORK">Work</option>
                                <option value="OTHER">Other</option>
                            </select>
                            <input type="text" onChange={e => updateContact({...contact, emailAddresses: contact.emailAddresses.map(otherEmailAddress => otherEmailAddress === emailAddress ? {...emailAddress, emailAddress: e.target.value} : otherEmailAddress)})}
                                placeholder="willi4wuff@gmail.com" value={emailAddress.emailAddress} />
                            <button onClick={_ => updateContact({...contact, emailAddresses: contact.emailAddresses.filter(otherEmailAddress => otherEmailAddress !== emailAddress)})}>Remove</button>
                        </li>
                    </>)}
                </ul>
                <button onClick={_ => updateContact({...contact, emailAddresses: [...contact.emailAddresses, new EmailAddress()]})}>Add email address</button>

                <h3>URLs</h3>
                <ul>
                    {contact.urls.map(url => <>
                        <li key={url.uuid}>
                            <select onChange={e => updateContact({...contact, urls: contact.urls.map(otherUrl => otherUrl === url ? {...url, urlType: e.target.value as UrlType} : otherUrl)})}
                                value={url.urlType}>
                                <option value="HOMEPAGE">Homepage</option>
                                <option value="PRIVATE">Private</option>
                                <option value="WORK">Work</option>
                                <option value="OTHER">Other</option>
                            </select>
                            <input type="text" onChange={e => updateContact({...contact, urls: contact.urls.map(otherUrl => otherUrl === url ? {...url, url: e.target.value} : otherUrl)})}
                                placeholder="www.lexinon.com" value={url.url} />
                            <button onClick={_ => updateContact({...contact, urls: contact.urls.filter(otherUrl => otherUrl !== url)})}>Remove</button>
                        </li>
                    </>)}
                </ul>
                <button onClick={_ => updateContact({...contact, urls: [...contact.urls, new Url()]})}>Add URL</button>

                <h3>Addresses</h3>
                <ul>
                    {contact.address.map(address => <>
                        <li key={address.uuid}>
                            <select onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, addressType: e.target.value as AddressType} : otherAddress)})}
                                value={address.addressType}>
                                <option value="PRIVATE">Private</option>
                                <option value="WORK">Work</option>
                                <option value="OTHER">Other</option>
                            </select><br />
                            <label htmlFor={"econt-address-street-" + address.uuid}>Street:</label>
                            <input type="text" id={"econt-address-street-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, street: e.target.value} : otherAddress)})}
                                placeholder="Herrenstein" value={address.street} />
                            <label htmlFor={"econt-address-housenumber-" + address.uuid}>House number:</label>
                            <input type="text" id={"econt-address-housenumber-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, houseNumber: e.target.value} : otherAddress)})}
                                placeholder="11" value={address.houseNumber} /><br />
                            <label htmlFor={"econt-address-extension-" + address.uuid}>Address extension:</label>
                            <input type="text" id={"econt-address-extension-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, addressExtension: e.target.value} : otherAddress)})}
                                placeholder="Right house" value={address.addressExtension} /><br />
                            <label htmlFor={"econt-address-zip-" + address.uuid}>Zip code:</label>
                            <input type="text" id={"econt-address-zip-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, zipCode: e.target.value} : otherAddress)})}
                                placeholder="48317" value={address.zipCode} />
                            <label htmlFor={"econt-address-city-" + address.uuid}>City:</label>
                            <input type="text" id={"econt-address-city-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, city: e.target.value} : otherAddress)})}
                                placeholder="Drensteinfurt" value={address.city} /><br />
                            <label htmlFor={"econt-address-region-" + address.uuid}>Region:</label>
                            <input type="text" id={"econt-address-region-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, region: e.target.value} : otherAddress)})}
                                placeholder="Nordrhein-Westfalen" value={address.region} />
                            <label htmlFor={"econt-address-country-" + address.uuid}>Country:</label>
                            <input type="text" id={"econt-address-country-" + address.uuid} onChange={e => updateContact({...contact, address: contact.address.map(otherAddress => otherAddress === address ? {...address, country: e.target.value} : otherAddress)})}
                                placeholder="Germany" value={address.country} /><br />
                            <button onClick={_ => updateContact({...contact, address: contact.address.filter(otherAddress => otherAddress !== address)})}>Remove</button>
                        </li>
                    </>)}
                </ul>
                <button onClick={_ => updateContact({...contact, address: [...contact.address, new Address()]})}>Add address</button>

                <h3>Social media</h3>
                <ul>
                    {contact.socialMediaNames.map(socialMediaName => <>
                        <li key={socialMediaName.uuid}>
                            <label htmlFor={"econt-social-platform-" + socialMediaName.uuid}>Platform:</label>
                            <input type="text" id={"econt-social-platform-" + socialMediaName.uuid} onChange={e => updateContact({...contact, socialMediaNames: contact.socialMediaNames.map(otherSocialMediaName => otherSocialMediaName === socialMediaName ? {...socialMediaName, platform: e.target.value} : otherSocialMediaName)})}
                                placeholder="Bluesky" value={socialMediaName.platform} />
                            <label htmlFor={"econt-social-name-" + socialMediaName.uuid}>Name:</label>
                            <input type="text" id={"econt-social-name-" + socialMediaName.uuid} onChange={e => updateContact({...contact, socialMediaNames: contact.socialMediaNames.map(otherSocialMediaName => otherSocialMediaName === socialMediaName ? {...socialMediaName, name: e.target.value} : otherSocialMediaName)})}
                                placeholder="@lexinon.bsky.social" value={socialMediaName.name} />
                            <button onClick={_ => updateContact({...contact, socialMediaNames: contact.socialMediaNames.filter(otherSocialMediaName => otherSocialMediaName !== socialMediaName)})}>Remove</button>
                        </li>
                    </>)}
                </ul>
                <button onClick={_ => updateContact({...contact, socialMediaNames: [...contact.socialMediaNames, new SocialMediaName()]})}>Add social media name</button>

                <br /><br />
                <button onClick={deleteContact}>Delete contact</button>
            </form>
        </>
    )
}