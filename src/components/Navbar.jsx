import React, { useState } from "react";

function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div className="navbar">
      <h1>NETFLIX</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
      />
    </div>
  );
}

export default Navbar;