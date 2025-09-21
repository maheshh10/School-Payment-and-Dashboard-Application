import React, { useEffect, useState } from "react";
import api from "../api/client";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const page = Number(searchParams.get("page") || 1);
  const limit = Number(searchParams.get("limit") || 10);
  const sort = searchParams.get("sort") || "payment_time";
  const order = searchParams.get("order") || "desc";
  const status = searchParams.get("status") || "";
  const school_ids = searchParams.get("school_ids") || "";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/transactions", {
          params: { page, limit, sort, order, status, school_ids, from, to },
          paramsSerializer: (params) =>
            new URLSearchParams(params).toString(),
        });
        setTransactions(res.data.data);
        setTotal(res.data.total);
      } catch {
        setTransactions([]);
        setTotal(0);
      }
    };
    fetchData();
  }, [page, limit, sort, order, status, school_ids, from, to]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="p-6">
      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          className="border p-2"
          placeholder="Status (success,pending,failed)"
          value={status}
          onChange={(e) => updateParam("status", e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="School IDs (comma separated)"
          value={school_ids}
          onChange={(e) => updateParam("school_ids", e.target.value)}
        />
        <input
          type="date"
          className="border p-2"
          value={from}
          onChange={(e) => updateParam("from", e.target.value)}
        />
        <input
          type="date"
          className="border p-2"
          value={to}
          onChange={(e) => updateParam("to", e.target.value)}
        />
        <select
          className="border p-2"
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value)}
        >
          <option value="payment_time">Payment Time</option>
          <option value="status">Status</option>
          <option value="transaction_amount">Transaction Amount</option>
        </select>
        <select
          className="border p-2"
          value={order}
          onChange={(e) => updateParam("order", e.target.value)}
        >
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
        <button
          className="ml-auto bg-green-600 p-2 rounded text-white"
          onClick={() => navigate("/create-payment")}
        >
          Create Payment
        </button>
      </div>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Collect ID</th>
            <th className="border p-2">School ID</th>
            <th className="border p-2">Gateway</th>
            <th className="border p-2">Order Amount</th>
            <th className="border p-2">Transaction Amount</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Custom Order ID</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 && (
            <tr>
              <td colSpan="7" className="p-4 text-center">
                No transactions found.
              </td>
            </tr>
          )}
          {transactions.map((t) => (
            <tr
              key={t.custom_order_id}
              className="hover:bg-blue-100 cursor-pointer"
              onClick={() => navigate(`/status?custom=${t.custom_order_id}`)}
            >
              <td className="border p-2">{t.collect_id}</td>
              <td className="border p-2">{t.school_id}</td>
              <td className="border p-2">{t.gateway}</td>
              <td className="border p-2">{t.order_amount}</td>
              <td className="border p-2">{t.transaction_amount ?? "-"}</td>
              <td className="border p-2">{t.status}</td>
              <td className="border p-2">{t.custom_order_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center gap-2 mt-4">
        <button
          disabled={page <= 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => updateParam("page", page - 1)}
        >
          Previous
        </button>
        <span className="p-2">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => updateParam("page", page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
