import React, { useState } from "react";

export default function PaginateStudents() {
  const pageSize = 10;
  const students = Array.from({ length: 95 }, (_, i) => `Student ${i + 1}`);

  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(students.length / pageSize);

  const start = (page - 1) * pageSize;
  const currentPageData = students.slice(start, start + pageSize);

  return (
    <div>
      <h3>Paginated Student Records</h3>

      <ul>
        {currentPageData.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Previous
      </button>

      <span> Page {page} of {totalPages} </span>

      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}
