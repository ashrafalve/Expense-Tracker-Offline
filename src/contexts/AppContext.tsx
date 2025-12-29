import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { getTranslation } from '../utils/i18n';
import type { Currency } from '../utils/currency';
import type { Translations, Language } from '../utils/i18n';
import { currencies, getDefaultCurrency } from '../utils/currency';
import { getDefaultLanguage } from '../utils/i18n';

interface AppContextType {
    currency: Currency;
    language: Language;
    t: Translations;
    changeCurrency: (currencyCode: string) => void;
    changeLanguage: (lang: Language) => void;
    availableCurrencies: Currency[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    // Currency state management
    const [currency, setCurrency] = useState<Currency>(() => {
        const saved = localStorage.getItem('currency');
        if (saved && currencies[saved]) {
            return currencies[saved];
        }
        return getDefaultCurrency();
    });

    // Language state management
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('language');
        if (saved && ['en', 'es', 'fr', 'de', 'hi', 'bn', 'ar', 'zh', 'ur', 'ja'].includes(saved)) {
            return saved as Language;
        }
        return getDefaultLanguage();
    });

    // Persist currency to localStorage
    useEffect(() => {
        localStorage.setItem('currency', currency.code);
    }, [currency]);

    // Persist language to localStorage and update HTML lang attribute
    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    // Currency change handler
    const changeCurrency = (currencyCode: string) => {
        if (currencies[currencyCode]) {
            setCurrency(currencies[currencyCode]);
        }
    };

    // Language change handler
    const changeLanguage = (lang: Language) => {
        setLanguage(lang);
    };

    // Memoize translations to avoid recalculating on every render
    const t = useMemo(() => getTranslation(language), [language]);

    // Memoize available currencies
    const availableCurrencies = useMemo(() => Object.values(currencies), []);

    const value = useMemo(
        () => ({
            currency,
            language,
            t,
            changeCurrency,
            changeLanguage,
            availableCurrencies,
        }),
        [currency, language, t, availableCurrencies]
    );

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};

