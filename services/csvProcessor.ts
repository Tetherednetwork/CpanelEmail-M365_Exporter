import { CPanelMailbox, M365Mailbox, PasswordOptions, ParsingError } from '../types';

interface ParseResult {
    validData: CPanelMailbox[];
    errors: ParsingError[];
}

// A simple regex to validate the email format.
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Parses a CSV string from cPanel into an array of CPanelMailbox objects.
 * It now also returns a list of errors for rows that could not be parsed.
 * Assumes CSV has headers: 'Email', 'Username', 'Domain'
 * @param csvContent The raw string content of the CSV file.
 * @returns An object containing `validData` and `errors`.
 */
export const parseCPanelCsv = (csvContent: string): ParseResult => {
    const lines = csvContent.trim().split(/\r?\n/);
    if (lines.length < 2) {
        return { validData: [], errors: [] };
    }

    const header = lines[0].split(',').map(h => h.trim().toLowerCase());
    const emailIndex = header.indexOf('email');
    const usernameIndex = header.indexOf('username');
    const domainIndex = header.indexOf('domain');

    if (emailIndex === -1 || usernameIndex === -1 || domainIndex === -1) {
        throw new Error("Invalid CSV headers. Expected 'Email', 'Username', and 'Domain'.");
    }

    const result: ParseResult = { validData: [], errors: [] };

    lines.slice(1).forEach((line, index) => {
        const rowNumber = index + 2; // +1 for slice, +1 for 1-based indexing
        if (!line.trim()) {
            return; // Skip empty lines silently
        }
        
        const values = line.split(',');
        const email = values[emailIndex]?.trim() || '';
        const username = values[usernameIndex]?.trim() || '';
        const domain = values[domainIndex]?.trim() || '';

        if (!email || !username || !domain) {
            result.errors.push({
                rowNumber,
                line,
                message: 'Row is missing data for Email, Username, or Domain.'
            });
            return;
        }

        if (!emailRegex.test(email)) {
             result.errors.push({
                rowNumber,
                line,
                message: 'Invalid email format.'
            });
            return;
        }

        result.validData.push({ email, username, domain });
    });

    return result;
};


/**
 * Generates a reasonably secure random password based on specified options.
 * @returns A random password string.
 */
const generateRandomPassword = (options: PasswordOptions): string => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    
    let charPool = '';
    let guaranteedChars = '';
    
    if (options.includeUppercase) {
        charPool += upper;
        guaranteedChars += upper[Math.floor(Math.random() * upper.length)];
    }
    if (options.includeLowercase) {
        charPool += lower;
        guaranteedChars += lower[Math.floor(Math.random() * lower.length)];
    }
    if (options.includeNumbers) {
        charPool += numbers;
        guaranteedChars += numbers[Math.floor(Math.random() * numbers.length)];
    }
    if (options.includeSymbols) {
        charPool += symbols;
        guaranteedChars += symbols[Math.floor(Math.random() * symbols.length)];
    }

    if (charPool === '') {
        throw new Error("Cannot generate password. At least one character type must be selected.");
    }

    const remainingLength = options.length - guaranteedChars.length;
    let password = guaranteedChars;

    for (let i = 0; i < remainingLength; i++) {
        password += charPool[Math.floor(Math.random() * charPool.length)];
    }

    // Shuffle the password to ensure randomness of guaranteed characters
    return password.split('').sort(() => 0.5 - Math.random()).join('');
};

/**
 * Transforms an array of CPanelMailbox objects to M365Mailbox objects.
 * @param data The array of parsed cPanel mailboxes.
 * @param passwordOptions The options for password generation.
 * @returns An array of M365Mailbox objects.
 */
export const transformToM365 = (data: CPanelMailbox[], passwordOptions: PasswordOptions): M365Mailbox[] => {
    return data.map(cpanelMailbox => {
        const username = cpanelMailbox.username;
        let firstName = 'User';
        let lastName = username;

        if (username.includes('.')) {
            const parts = username.split('.');
            firstName = parts[0];
            lastName = parts.slice(1).join(' ');
        } else if (username.includes('_')) {
             const parts = username.split('_');
            firstName = parts[0];
            lastName = parts.slice(1).join(' ');
        }
        
        const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
        firstName = capitalize(firstName);
        lastName = capitalize(lastName);

        return {
            userPrincipalName: cpanelMailbox.email,
            firstName: firstName,
            lastName: lastName,
            displayName: `${firstName} ${lastName}`,
            usageLocation: 'US', // Default usage location
            password: passwordOptions.generate ? generateRandomPassword(passwordOptions) : undefined,
        };
    });
};

/**
 * Generates a CSV string for M365 bulk import.
 * @param data The array of M365Mailbox objects.
 * @returns A CSV formatted string.
 */
export const generateM365Csv = (data: M365Mailbox[]): string => {
    const header = [
        'UserPrincipalName',
        'FirstName',
        'LastName',
        'DisplayName',
        'UsageLocation',
        'Password',
        'LicenseAssignment' // Added for user convenience
    ];

    const rows = data.map(user => [
        user.userPrincipalName,
        user.firstName,
        user.lastName,
        user.displayName,
        user.usageLocation,
        user.password ? `"${user.password}"` : '', // Enclose password in quotes if it exists
        'YOUR_LICENSE_SKU_HERE' // Placeholder
    ].join(','));

    return [header.join(','), ...rows].join('\n');
};

/**
 * Generates a PowerShell script for creating M365 users.
 * @param data The array of M365Mailbox objects.
 * @returns A string containing the PowerShell script.
 */
export const generatePowerShellScript = (data: M365Mailbox[]): string => {
    const scriptHeader = `# PowerShell Script to Create Microsoft 365 Users
# 1. Connect to Microsoft 365: Connect-MsolService
# 2. Replace 'YOUR_LICENSE_SKU_HERE' with your actual license SKU (e.g., "yourtenant:O365_BUSINESS_PREMIUM").
#    - To find your SKUs, run: Get-MsolAccountSku
# 3. Run this script in your PowerShell terminal.

$LicenseSku = "YOUR_LICENSE_SKU_HERE"

`;

    const userCommands = data.map(user => {
        if (user.password) {
            return `# Create user: ${user.displayName} with a pre-defined password.
$Password = ConvertTo-SecureString "${user.password}" -AsPlainText -Force
New-MsolUser -UserPrincipalName "${user.userPrincipalName}" -DisplayName "${user.displayName}" -FirstName "${user.firstName}" -LastName "${user.lastName}" -Password $Password -ForceChangePassword $false -UsageLocation "${user.usageLocation}"
Set-MsolUserLicense -UserPrincipalName "${user.userPrincipalName}" -AddLicenses $LicenseSku
Write-Host "Created and licensed user: ${user.userPrincipalName}"
`;
        } else {
            return `# Create user: ${user.displayName}. User must set password on first login.
New-MsolUser -UserPrincipalName "${user.userPrincipalName}" -DisplayName "${user.displayName}" -FirstName "${user.firstName}" -LastName "${user.lastName}" -ForceChangePassword $true -UsageLocation "${user.usageLocation}"
Set-MsolUserLicense -UserPrincipalName "${user.userPrincipalName}" -AddLicenses $LicenseSku
Write-Host "Created and licensed user (passwordless): ${user.userPrincipalName}"
`;
        }
    }).join('\n');

    return scriptHeader + userCommands;
};
