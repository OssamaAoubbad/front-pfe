import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';

const SearchBox = () => {
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { t } = useTranslation();

  return (
    <div className="relative">
      {showSearchBox ? (
        <div className="absolute right-0 top-0 w-64 flex items-center z-50">
          <input
            type="text"
            placeholder={t('header.search')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-zinc-800 py-2 pl-10 pr-4 text-sm text-gray-700 dark:text-gray-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
          <button
            onClick={() => setShowSearchBox(false)}
            className="absolute right-2 top-2.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
          >
            <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <button 
          onClick={() => setShowSearchBox(true)}
          className="hidden md:flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 bg-gray-100 dark:bg-zinc-700 py-1.5 px-3 rounded-lg"
        >
          <Search className="w-4 h-4 mr-2" />
          <span>{t('header.search')}</span>
        </button>
      )}
    </div>
  );
};

export default SearchBox;