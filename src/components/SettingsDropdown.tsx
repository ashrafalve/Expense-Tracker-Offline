import { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { Language } from '../utils/i18n';
import { getLanguageName } from '../utils/i18n';

export const SettingsDropdown = () => {
    const { currency, language, changeCurrency, changeLanguage, availableCurrencies } = useAppContext();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const languages: Language[] = ['en', 'hi', 'bn', 'ur', 'zh', 'es', 'fr', 'de', 'ar', 'ja'];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg flex items-center gap-2"
                aria-label="Settings"
            >
                <span className="text-xl">⚙️</span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 z-50 animate-scaleIn">
                    <div className="space-y-4">
                        {/* Currency Selector */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                💱 Currency
                            </label>
                            <select
                                value={currency.code}
                                onChange={(e) => changeCurrency(e.target.value)}
                                className="w-full px-3 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            >
                                {availableCurrencies.map((curr) => (
                                    <option key={curr.code} value={curr.code}>
                                        {curr.symbol} {curr.name} ({curr.code})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Language Selector */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                🌐 Language
                            </label>
                            <select
                                value={language}
                                onChange={(e) => changeLanguage(e.target.value as Language)}
                                className="w-full px-3 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            >
                                {languages.map((lang) => (
                                    <option key={lang} value={lang}>
                                        {getLanguageName(lang)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

