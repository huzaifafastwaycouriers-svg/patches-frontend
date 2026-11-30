"use client";

import { useEffect, useState } from "react";

import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";
import CustomTable from "../../../shared/components/CustomTable";
import SearchInput from "../../../shared/components/SearchInput";
import TableSkeleton from "../../../shared/components/TableSkeleton";
import ShowWebsiteInfoModal from "../../../shared/Modal/ShowWebsiteInfoModal";

export default function Page() {
  const [requests, setRequests] = useState([]);
  const [data, setData] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState({
    fetchRequest: false,
    acceptRequest: false,
  });
  const pageLimit = 10;

  const getRequests = async () => {
    setLoading((prev) => ({ ...prev, fetchRequest: true }));
    try {
      const response = await api.get(
        `/api/v1/admin/website/all?editMode=true`,
        // page=${currentPage}&limit=${pageLimit}&search=${searchInput}
      );
      setRequests(response.data || []);
      setTotalRecords(response.totalRecords || response.total || 0);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
    setLoading((prev) => ({ ...prev, fetchRequest: false }));
  };

  const columns = [
    { header: "Domain Name", accessor: "domain", width: 30 }, // 90% width
    { header: "Shop Name", accessor: "shopName", width: 30 }, // 30% width
    // { header: "Permission Granted", accessor: "ownerName", width: 30 }, // 30% width
    { header: "", accessor: "", width: 40 }, // 30% width
  ];

  const handleAcceptRequest = async (websiteId) => {
    setLoading((prev) => ({ ...prev, acceptRequest: true }));

    try {
      const response = await api.patch(
        `/api/v1/admin/website/accept-edit-request/${websiteId}`,
        {
          accept: true,
        },
      );
      if (response.status === "success" && response.data) {
        toast.success("Edit request accepted successfully!");
        setIsModalOpen(false);
        getRequests();
      }
    } catch (error) {
      toast.error(error);
    }
    setLoading((prev) => ({ ...prev, acceptRequest: false }));
  };

  useEffect(() => {
    getRequests();
  }, [currentPage, searchInput]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">Requests</h1>
      </div>

      <div>
        <div>
          <SearchInput onSearch={(value) => setSearchInput(value)} />
        </div>
        <div className="py-8">
          {loading?.fetchRequest ? (
            <TableSkeleton
              rows={10}
              columns={columns.length}
            />
          ) : (
            <CustomTable
              columns={columns}
              data={requests}
              itemsPerPage={pageLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalRecords={totalRecords}
              actions={(row) => {
                return (
                  <div className="flex gap-2 justify-center items-center">
                    <FaEye
                      onClick={() => {
                        setData(row);
                        setIsModalOpen(true);
                      }}
                    />
                  </div>
                );
              }}
            />
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {/* Add User Modal */}
      {isModalOpen && (
        <ShowWebsiteInfoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          data={data && data}
          onSubmit={handleAcceptRequest}
          loading={loading?.acceptRequest}
        />
      )}
    </div>
  );
}
