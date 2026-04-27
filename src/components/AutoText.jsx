import React, { useState, useEffect } from 'react';
import { useTranslation } from '../context/LanguageContext';

/**
 * AutoText Component
 * Automatically translates its children (string) if the current language is not English.
 * Falls back to original text while loading or on error.
 */
const AutoText = ({ children }) => {
  const { language, translateText } = useTranslation();
  const [displayText, setDisplayText] = useState(children);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const handleTranslation = async () => {
      if (language === 'en' || !children || typeof children !== 'string') {
        setDisplayText(children);
        return;
      }

      setLoading(true);
      const translated = await translateText(children, language);
      
      if (isMounted) {
        setDisplayText(translated);
        setLoading(false);
      }
    };

    handleTranslation();

    return () => {
      isMounted = false;
    };
  }, [children, language, translateText]);

  return (
    <span className={loading ? 'auto-translating' : ''}>
      {displayText}
    </span>
  );
};

export default AutoText;
