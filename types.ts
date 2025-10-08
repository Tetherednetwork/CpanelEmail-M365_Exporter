export interface CPanelMailbox {
    email: string;
    username: string;
    domain: string;
}

export interface M365Mailbox {
    userPrincipalName: string;
    firstName: string;
    lastName: string;
    displayName: string;
    usageLocation: string; // ISO 3166-1 alpha-2 country code
    password?: string; // Optional because we might not always generate it
}

export interface PasswordOptions {
    generate: boolean;
    length: number;
    includeNumbers: boolean;
    includeSymbols: boolean;
    includeUppercase: boolean;
    includeLowercase: boolean;
}

export interface ParsingError {
    rowNumber: number;
    line: string;
    message: string;
}
