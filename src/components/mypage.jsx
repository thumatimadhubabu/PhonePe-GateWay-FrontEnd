import React, { useState, useEffect } from "react";
import "./users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Show 5 records per page

  useEffect(() => {
    fetch("http://192.168.0.123:8008/api/wheels-specifications/") // Django API
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data);
        setUsers(Array.isArray(data) ? data : data.results || []);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Pagination Logic
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = users.slice(startIndex, startIndex + itemsPerPage);

  // Generate visible page numbers with dots (...)
  const getPageNumbers = () => {
    let pages = [];

    if (currentPage > 2) pages.push(1); // always show first page
    if (currentPage > 3) pages.push("...");

    for (
      let i = Math.max(1, currentPage - 1);
      i <= Math.min(totalPages, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) pages.push("...");
    if (currentPage < totalPages - 1) pages.push(totalPages);

    return pages;
  };

  return (
    <div className="users-container">
      <h2>Users from Django API</h2>

      {/* Display Users */}
      <ul className="users-list">
        {currentItems.length > 0 ? (
          currentItems.map((u) => (
            <li key={u.id}>
              <strong>Condemning Dia:</strong> {u.condemningDia} <br />
              <strong>Last Shop Issue Size:</strong> {u.lastShopIssueSize}
            </li>
          ))
        ) : (
          <p>No users found.</p>
        )}
      </ul>

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          ⬅ Prev
        </button>

        {getPageNumbers().map((num, index) =>
          num === "..." ? (
            <span key={index} className="dots">
              ...
            </span>
          ) : (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={currentPage === num ? "active" : ""}
            >
              {num}
            </button>
          )
        )}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default Users;
