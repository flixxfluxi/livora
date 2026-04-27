import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'EGP');
  
  // Use a ref for the translation cache to avoid re-render loops
  const cacheRef = useRef({});
  
  // Safely initialize cache from localStorage
  useEffect(() => {
    try {
      const savedCache = localStorage.getItem('auto_translation_cache');
      if (savedCache) {
        cacheRef.current = JSON.parse(savedCache);
      }
    } catch (e) {
      console.error('Failed to load translation cache:', e);
      cacheRef.current = {};
    }
  }, []);

  const exchangeRates = useMemo(() => ({
    EGP: 1,
    USD: 0.021, 
    EUR: 0.019,
    GBP: 0.017,
    SAR: 0.078,
  }), []);

  const currencySymbols = useMemo(() => ({
    EGP: 'EGP',
    USD: '$',
    EUR: '€',
    GBP: '£',
    SAR: 'SR',
  }), []);

  useEffect(() => {
    localStorage.setItem('language', language);
    localStorage.setItem('currency', currency);
    
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = language;
    }
  }, [language, currency]);

  const t = useCallback((key) => {
    try {
      return translations[language]?.[key] || key;
    } catch (e) {
      return key;
    }
  }, [language]);

  const formatPrice = useCallback((priceInEgp) => {
    try {
      const converted = priceInEgp * exchangeRates[currency];
      const symbol = currencySymbols[currency];
      
      if (currency === 'EGP') {
        return `${Math.round(converted).toLocaleString()} ${symbol}`;
      }
      
      const formattedValue = converted > 1000 
        ? Math.round(converted).toLocaleString() 
        : converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
        
      return language === 'ar' 
        ? `${formattedValue} ${symbol}`
        : `${symbol}${formattedValue}`;
    } catch (e) {
      return `${priceInEgp} EGP`;
    }
  }, [currency, language, exchangeRates, currencySymbols]);

  const translateText = useCallback(async (text, targetLang) => {
    if (!text || targetLang === 'en' || targetLang === 'English' || language === 'en') return text;
    if (typeof text !== 'string') return text;
    
    const cacheKey = `${targetLang}_${text}`;
    if (cacheRef.current[cacheKey]) return cacheRef.current[cacheKey];

    // Check localStorage specifically
    try {
      const localCached = localStorage.getItem(`auto_trans_${cacheKey}`);
      if (localCached) {
        cacheRef.current[cacheKey] = localCached;
        return localCached;
      }
    } catch (e) {}

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Translation API error');
      
      const data = await response.json();
      if (!data || !Array.isArray(data[0])) throw new Error('Invalid translation data');
      
      const translated = data[0].map(item => item ? item[0] : '').join('');
      
      if (!translated) return text;

      // Update cache
      cacheRef.current[cacheKey] = translated;
      try {
        localStorage.setItem(`auto_trans_${cacheKey}`, translated);
        localStorage.setItem('auto_translation_cache', JSON.stringify(cacheRef.current));
      } catch (e) {}
      
      return translated;
    } catch (err) {
      console.warn('Auto-translation failed for:', text, err);
      return text;
    }
  }, [language]);

  const contextValue = useMemo(() => ({ 
    language, 
    setLanguage, 
    currency, 
    setCurrency, 
    t, 
    formatPrice,
    translateText,
    currencySymbols,
    currencies: Object.keys(exchangeRates),
    languages: ['en', 'ar', 'ru']
  }), [language, currency, t, formatPrice, translateText, exchangeRates, currencySymbols]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};
