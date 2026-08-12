import "../styles/Search.css";

const SearchBar = ({ searchText, setSearchText }) => {
  return (
    <div className="search-container">
      <label htmlFor="product-search">Search Products</label>
      <div className="search-row">
        <input
          id="product-search"
          type="text"
          placeholder="Search products..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        {searchText && (
          <button type="button" onClick={() => setSearchText("")}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
