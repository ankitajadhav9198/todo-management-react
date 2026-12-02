
import { useEffect, useState } from "react";

function SearchBar({ onSearch }) {
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchText);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchText, onSearch]);

  const handleChange = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search todos by title..."
        value={searchText}
        onChange={handleChange}
      />

      <button
        type="button"
        onClick={() => setSearchText("")}
      >
        Clear
      </button>
    </div>
  );
}

export default SearchBar;
