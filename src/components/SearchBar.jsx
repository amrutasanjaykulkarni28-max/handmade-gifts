function SearchBar({ searchTerm, onSearchChange }) {

    return (
        <div className="search-bar input-group">

            <span className="input-group-text">
                <i className="bi bi-search"></i>
            </span>

            <input
                type="text"
                className="form-control"
                placeholder="Search handmade products..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
            />

        </div>
    );
}

export default SearchBar;