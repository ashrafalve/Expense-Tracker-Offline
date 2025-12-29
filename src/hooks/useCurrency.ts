import { useState, useEffect } from 'react';
import type { Currency } from '../utils/currency';
import { currencies, getDefaultCurrency } from '../utils/currency';

export const useCurrency = () => {
  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('currency');
    if (saved && currencies[saved]) {
      return currencies[saved];
    }
    return getDefaultCurrency();
  });

  useEffect(() => {
    localStorage.setItem('currency', currency.code);
  }, [currency]);

  const changeCurrency = (currencyCode: string) => {
    if (currencies[currencyCode]) {
      setCurrency(currencies[currencyCode]);
    }
  };

  return { currency, changeCurrency, availableCurrencies: Object.values(currencies) };
};

