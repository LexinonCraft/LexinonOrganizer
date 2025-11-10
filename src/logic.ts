import { v4 as uuidv4 } from "uuid"
import vCard from "vcards-js"

export type PhoneNumberType =  "MOBILE" | "PRIVATE" | "WORK" | "FAX PRIVATE" | "FAX WORK" | "OTHER"

export const phoneNumberTypes: Record<string, string> = {
    "MOBILE": "Mobile",
    "PRIVATE": "Private",
    "WORK": "Work",
    "FAX PRIVATE": "Fax Private",
    "FAX WORK": "Fax Work",
    "OTHER": "Other"
}

export class PhoneNumber {
    uuid: string = uuidv4()
    phoneNumberType: PhoneNumberType = "MOBILE"
    phoneNumber: string = ""
}

export type EmailAddressType = "PRIVATE" | "WORK" | "OTHER"

export const emailAddressTypes: Record<string, string> = {
    "PRIVATE": "Private",
    "WORK": "Work",
    "OTHER": "Other"
}

export class EmailAddress {
    uuid: string = uuidv4()
    emailAddressType: EmailAddressType = "PRIVATE"
    emailAddress: string = ""
}

export type UrlType = "HOMEPAGE" | "PRIVATE" | "WORK" | "OTHER"

export const urlTypes: Record<string, string> = {
    "HOMEPAGE": "Homepage",
    "PRIVATE": "Private",
    "WORK": "Work",
    "OTHER": "Other"
}

export class Url {
    uuid: string = uuidv4()
    urlType: UrlType = "HOMEPAGE"
    url: string = ""
}

export type AddressType = "PRIVATE" | "WORK" | "OTHER"

export const addressTypes: Record<string, string> = {
    "PRIVATE": "Private",
    "WORK": "Work",
    "OTHER": "Other"
}

export class Address {
    uuid: string = uuidv4()
    addressType: AddressType = "PRIVATE"
    street: string = ""
    houseNumber: string = ""
    addressExtension: string = ""
    zipCode: string = ""
    city: string = ""
    region: string = ""
    country: string = ""
}

export class SocialMediaName {
    uuid: string = uuidv4()
    platform: string = ""
    name: string = ""
}

export class Contact {
    uuid: string = uuidv4()
    profilePicture: string | undefined = undefined
    firstName: string = ""
    lastName: string = ""
    note: string = ""
    group: string = ""
    pronouns: string = ""
    birthday: string = "" // ???
    phoneNumbers: PhoneNumber[] = []
    emailAddresses: EmailAddress[] = []
    urls: Url[] = []
    address: Address[] = []
    socialMediaNames: SocialMediaName[] = []
}

export function addressNotEmpty(address: Address) {
    if (address.street.trim().length != 0)
        return true
    if (address.houseNumber.trim().length != 0)
        return true
    if (address.addressExtension.trim().length != 0)
        return true
    if (address.zipCode.trim().length != 0)
        return true
    if (address.city.trim().length != 0)
        return true
    if (address.region.trim().length != 0)
        return true
    if (address.country.trim().length != 0)
        return true
    return false
}

export function exportContact(contact: Contact) {
    let v = vCard()
    v.firstName = contact.firstName
    v.lastName = contact.lastName
    v.uid = contact.uuid
    v.role = contact.group
    v.birthday = new Date(contact.birthday)
    v.note = contact.note

    for (let i = 0; i < contact.phoneNumbers.length; i++) {
        let phoneNumber = contact.phoneNumbers[i]
        if ((phoneNumber.phoneNumberType == "PRIVATE" || phoneNumber.phoneNumberType == "OTHER") && !v.homePhone)
            v.homePhone = phoneNumber.phoneNumber
        if (phoneNumber.phoneNumberType == "MOBILE" && !v.cellPhone)
            v.cellPhone = phoneNumber.phoneNumber
        if (phoneNumber.phoneNumberType == "WORK" && !v.workPhone)
            v.workPhone = phoneNumber.phoneNumber
        if (phoneNumber.phoneNumberType == "FAX PRIVATE" && !v.homeFax)
            v.homeFax = phoneNumber.phoneNumber
        if (phoneNumber.phoneNumberType == "FAX WORK" && !v.workFax)
            v.workFax = phoneNumber.phoneNumber
    }

    for (let i = 0; i < contact.emailAddresses.length; i++) {
        let emailAddress = contact.emailAddresses[i]
        if ((emailAddress.emailAddressType == "PRIVATE" || emailAddress.emailAddressType == "OTHER") && !v.email)
            v.email = emailAddress.emailAddress
        if (emailAddress.emailAddressType == "WORK" && !v.workEmail)
            v.workEmail = emailAddress.emailAddress
    }

    for (let i = 0; i < contact.urls.length; i++) {
        let url = contact.urls[i]
        if (url.urlType != "WORK" && !v.url)
            v.url = url.url
        if (url.urlType == "WORK" && !v.workUrl)
            v.workUrl = url.url
    }

    for (let i = 0; i < contact.address.length; i++) {
        let address = contact.address[i]
        if (address.addressType != "WORK" && !v.homeAddress.label)
            v.homeAddress = {
                label: addressTypes[address.addressType],
                street: address.street + " " + address.houseNumber + " " + address.addressExtension,
                city: address.city,
                stateProvince: address.region,
                postalCode: address.zipCode,
                countryRegion: address.country
            }
        if (address.addressType == "WORK" && !v.workAddress.label)
            v.workAddress = {
                label: addressTypes[address.addressType],
                street: address.street + " " + address.houseNumber + " " + address.addressExtension,
                city: address.city,
                stateProvince: address.region,
                postalCode: address.zipCode,
                countryRegion: address.country
            }
    }

    v.socialUrls = {}
    for (let i = 0; i < contact.socialMediaNames.length; i++) {
        let socialMediaName = contact.socialMediaNames[i]
        if (!v.socialUrls[socialMediaName.platform])
            v.socialUrls[socialMediaName.platform] = socialMediaName.name
    }

    let blob = new Blob([v.getFormattedString()], { type: "text/vcard" })
    let a = document.createElement("a")
    a.download = contact.firstName + " " + contact.lastName + ".vcf"
    a.href = window.URL.createObjectURL(blob)
    a.click()
}
