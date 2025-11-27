"use client";

import React, { useEffect, useState } from "react";
import "../../styles/customer.css";

// import ApiServices from "../../api/services/api/ApiServices";
// import ApiEndpoint from "../../api/services/api/ApiEndpoint";
import { dummyCustomers } from "../../api/services/api/constant";

import SearchBar from "../../components/SearchBar";
import { Customer } from "@/types/module";


export default function Page() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const fetchData = async () => {
    try {
      // ---- API Commented (Do Not Remove) ----
      // const token = localStorage.getItem("token");
      // const headers = {
      //   "Content-Type": "application/json",
      //   authorization: `${token}`,
      // };
      // const response = await ApiServices.GetApiCall(ApiEndpoint.GetCustomers, headers);
      // if (response?.data) setCustomers(response.data);

      setCustomers(dummyCustomers);
    } catch (err) {
      setCustomers(dummyCustomers);
    }
  };

  const changeStatus = async (id: string) => {
    try {
      // ---- API Commented (Do Not Remove) ----
      // const token = localStorage.getItem("token");
      // const body = { id };
      // const headers = { "Content-Type": "application/json", authorization: `${token}` };
      // const response = await ApiServices.PutApiCall(ApiEndpoint.StatusChange, JSON.stringify(body), headers);
      // if (response?.success) fetchData();

      
      setCustomers((prev) =>
        prev.map((c) =>
          c._id === id
            ? { ...c, status: c.status === "Blocked" ? "Active" : "Blocked" }
            : c
        )
      );
    } catch (err) {
      console.log("Error updating status");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredCustomers = customers.filter((c) => {
    const text = search.toLowerCase();
    return (
      c.Fname.toLowerCase().includes(text) ||
      c.email.toLowerCase().includes(text) ||
      c.role.toLowerCase().includes(text)
    );
  });

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="customer-container">
      <h2>Customers</h2>

      <SearchBar
        value={search}
        onChange={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
        placeholder="Search by name, email, or role..."
      />

      <div className="customer-table">
        <div className="customer-header">
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Status</div>
          <div></div>
        </div>

        {paginatedCustomers.map((customer) => (
          <div className="customer-row" key={customer._id}>
            <div>{customer.Fname}</div>
            <div>{customer.email}</div>
            <div>{customer.role}</div>

            <div>
              <span className={`status ${customer.status.toLowerCase()}`}>
                {customer.status}
              </span>
            </div>

            <div>
              {customer.status === "Blocked" ? (
                <button
                  className="unblock-btn"
                  onClick={() => changeStatus(customer._id)}
                >
                  Unblock
                </button>
              ) : (
                <button
                  className="block-btn"
                  onClick={() => changeStatus(customer._id)}
                >
                  Block
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="pagination-btn"
        >
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => setCurrentPage(pageNum)}
            className={`pagination-btn ${
              currentPage === pageNum ? "active-page" : ""
            }`}
          >
            {pageNum}
          </button>
        ))}

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="pagination-btn"
        >
          ›
        </button>
      </div>
    </div>
  );
}
