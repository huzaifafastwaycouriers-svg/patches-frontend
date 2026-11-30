"use client";

import { useEffect, useState } from "react";

import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
import { FaEye, FaRegEdit } from "react-icons/fa";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import CustomTable from "../../../shared/components/CustomTable";
import SearchInput from "../../../shared/components/SearchInput";
import TableSkeleton from "../../../shared/components/TableSkeleton";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const [individualUser, setIndividualUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [sureModalOpen, setSureModalOpen] = useState(false);
  const [isBlockedByAdmin, setIsBlockedByAdmin] = useState(false);
  const [loading, setLoading] = useState({
    fetchOrders: false,
    blockUnblock: false,
  });
  const [slug, setSlug] = useState("");
  const pageLimit = 10;

  const getOrders = async () => {
    setLoading((prev) => ({ ...prev, fetchOrders: true }));
    try {
      const response = await api.get(`/api/v1/orders`);
      setOrders(response.data || []);
      setTotalRecords(response.totalRecords || response.total || 0);
    } catch (error) {
      toast.error("Error fetching orders:", error);
    }
    setLoading((prev) => ({ ...prev, fetchOrders: false }));
  };

  const columns = [
    { header: "Order ID", accessor: "_id", width: 20 }, // 30% width
    { header: "Date", accessor: "createdAt", width: 10 }, // 30% width
    { header: "Email", accessor: "email", width: 20 }, // 30% width
    { header: "Quantity", accessor: "quantity", width: 20 }, // 30% width
    { header: "Status", accessor: "status", width: 10 }, // 30% width
  ];

  useEffect(() => {
    getOrders();
  }, [currentPage, searchInput]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">Orders</h1>
      </div>

      <div>
        <div>
          <SearchInput onSearch={(value) => setSearchInput(value)} />
        </div>
        <div className="py-8">
          {loading?.fetchOrders ? (
            <TableSkeleton
              rows={10}
              columns={columns.length}
            />
          ) : (
            <CustomTable
              columns={columns}
              data={orders}
              itemsPerPage={pageLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalRecords={totalRecords}
              actions={(row) => {
                return (
                  <div className="flex gap-2 justify-center items-center">
                    <FaEye
                      className="hover:cursor-pointer"
                      onClick={() =>
                        router.push(`/dashboard/orders/${row?._id}`)
                      }
                    />
                    <div
                      className="hover:cursor-pointer"
                      onClick={() => {
                        setIsBlockedByAdmin(row?.isBlockedByAdmin);
                        setSlug(row?.slug);
                        setSureModalOpen(true);
                      }}
                    >
                      {row?.isBlockedByAdmin ? (
                        <FaToggleOff
                          color="red"
                          size={22}
                        />
                      ) : (
                        <FaToggleOn
                          color="green"
                          size={22}
                        />
                      )}
                    </div>
                  </div>
                );
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
