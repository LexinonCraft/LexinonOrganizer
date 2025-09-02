import { v4 as uuidv4 } from "uuid"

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
