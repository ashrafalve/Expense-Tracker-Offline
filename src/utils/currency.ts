export interface Currency {
    code: string;
    name: string;
    symbol: string;
    position: 'before' | 'after';
    decimalPlaces: number;
}

export const currencies: Record<string, Currency> = {
    USD: {
        code: 'USD',
        name: 'US Dollar',
        symbol: '$',
        position: 'before',
        decimalPlaces: 2,
    },
    EUR: {
        code: 'EUR',
        name: 'Euro',
        symbol: '€',
        position: 'before',
        decimalPlaces: 2,
    },
    GBP: {
        code: 'GBP',
        name: 'British Pound',
        symbol: '£',
        position: 'before',
        decimalPlaces: 2,
    },
    INR: {
        code: 'INR',
        name: 'Indian Rupee',
        symbol: '₹',
        position: 'before',
        decimalPlaces: 2,
    },
    BDT: {
        code: 'BDT',
        name: 'Bangladeshi Taka',
        symbol: '৳',
        position: 'before',
        decimalPlaces: 2,
    },
    JPY: {
        code: 'JPY',
        name: 'Japanese Yen',
        symbol: '¥',
        position: 'before',
        decimalPlaces: 0,
    },
    CNY: {
        code: 'CNY',
        name: 'Chinese Yuan',
        symbol: '¥',
        position: 'before',
        decimalPlaces: 2,
    },
    AUD: {
        code: 'AUD',
        name: 'Australian Dollar',
        symbol: 'A$',
        position: 'before',
        decimalPlaces: 2,
    },
    CAD: {
        code: 'CAD',
        name: 'Canadian Dollar',
        symbol: 'C$',
        position: 'before',
        decimalPlaces: 2,
    },
    PKR: {
        code: 'PKR',
        name: 'Pakistani Rupee',
        symbol: '₨',
        position: 'before',
        decimalPlaces: 2,
    },
    SAR: {
        code: 'SAR',
        name: 'Saudi Riyal',
        symbol: '﷼',
        position: 'before',
        decimalPlaces: 2,
    },
    AED: {
        code: 'AED',
        name: 'UAE Dirham',
        symbol: 'د.إ',
        position: 'before',
        decimalPlaces: 2,
    },
};

export const formatCurrency = (amount: number, currency: Currency): string => {
    const formattedAmount = amount.toFixed(currency.decimalPlaces);

    if (currency.position === 'before') {
        return `${currency.symbol}${formattedAmount}`;
    } else {
        return `${formattedAmount} ${currency.symbol}`;
    }
};

export const getDefaultCurrency = (): Currency => {
    // Try to detect from browser locale
    const locale = navigator.language || 'en-US';

    // Map common locales to currencies
    const localeToCurrency: Record<string, string> = {
        'en-US': 'USD',
        'en-GB': 'GBP',
        'en-IN': 'INR',
        'en-BD': 'BDT',
        'en-PK': 'PKR',
        'en-AU': 'AUD',
        'en-CA': 'CAD',
        'de-DE': 'EUR',
        'de-AT': 'EUR',
        'fr-FR': 'EUR',
        'es-ES': 'EUR',
        'it-IT': 'EUR',
        'ja-JP': 'JPY',
        'zh-CN': 'CNY',
        'ar-SA': 'SAR',
        'ar-AE': 'AED',
    };

    const currencyCode = localeToCurrency[locale] || 'USD';
    return currencies[currencyCode] || currencies.USD;
};

