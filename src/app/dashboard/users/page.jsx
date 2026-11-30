"use client";

import { use, useEffect, useState } from "react";

import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
import CustomTable from "../../../shared/components/CustomTable";
import SearchInput from "../../../shared/components/SearchInput";
import TableSkeleton from "../../../shared/components/TableSkeleton";
import { FaEye, FaRegEdit } from "react-icons/fa";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import AreYouSureModal from "../../../shared/Modal/AreYouSureModal";
import AddUserModal from "../../../shared/Modal/AddUserModal";
import CustomButton from "../../../shared/components/CustomButton";
import { useRouter } from "next/navigation";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [individualUser, setIndividualUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [sureModalOpen, setSureModalOpen] = useState(false);
  const [isBlockedByAdmin, setIsBlockedByAdmin] = useState(false);
  const [loading, setLoading] = useState({
    blockUnblock: false,
    fetchUsers: false,
  });
  const [slug, setSlug] = useState("");
  const pageLimit = 10;

  const router = useRouter();

  const getUsers = async () => {
    setLoading((prev) => ({ ...prev, fetchUsers: true }));
    try {
      const response = await api.get(
        `/api/v1/admin/get-users/all?page=${currentPage}&limit=${pageLimit}&search=${searchInput}`,
      );
      setUsers(response.data?.data || []);
      setTotalRecords(response.data?.totalRecords || response.data?.total || 0);
    } catch (error) {
      toast.error("Error fetching users:", error);
    }
    setLoading((prev) => ({ ...prev, fetchUsers: false }));
  };

  const columns = [
    { header: "ID", accessor: "_id", width: 20 }, // 10% width
    { header: "First Name", accessor: "firstName", width: 20 }, // 30% width
    { header: "Last Name", accessor: "lastName", width: 20 }, // 30% width
    { header: "Email", accessor: "email", width: 25 }, // 30% width
    { header: "Phone Number", accessor: "phoneNumber", width: 25 }, // 30% width
    // { header: "City", accessor: "city", width: 10 }, // 30% width
  ];

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    const newUser = {
      name: values.name,
      email: values.email,
      phoneNumber: values.phone,
      password: values.password,
      confirmPassword: values.confirmPassword,
      city: values.city,
    };

    try {
      const response = await api.post("/api/v1/admin/user/create", newUser);
      if (response.data) {
        toast.success("User created successfully!");

        // Refresh users list from API instead of local state manipulation
        getUsers();

        setIsModalOpen(false);
        resetForm();
      } else {
        // Handle API error
        const errorMessage = response.error || "Cannot create user.";

        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Create user error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.";
      console.error("Error message:", errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // const handleBlockUnblock = async () => {
  //   setLoading((prev) => ({ ...prev, blockUnblock: true }));
  //   // API call to block/unblock user
  //   const response = await api.patch(
  //     `/api/v1/admin/user/block/unblock/${slug}`,
  //     {
  //       isActive: !isBlockedByAdmin,
  //     },
  //   );
  //   if (response.data) {
  //     toast.success(
  //       `User ${isBlockedByAdmin ? "unblocked" : "blocked"} successfully!`,
  //     );
  //     const updatedUsers = users?.map((user) => {
  //       if (user.slug === slug) {
  //         return { ...user, isBlockedByAdmin: !isBlockedByAdmin };
  //       }
  //       return user;
  //     });
  //     setUsers(updatedUsers);
  //   } else {
  //     toast.error("Failed to update user status. Please try again.");
  //   }
  //   setSureModalOpen(false);
  //   setLoading((prev) => ({ ...prev, blockUnblock: false }));
  // };

  // const handleEditUser = async (values, { setSubmitting, resetForm }) => {
  //   const updatedUser = {
  //     name: values.name,
  //     email: values.email,
  //     phoneNumber: values.phone,
  //     city: values.city,
  //   };

  //   try {
  //     const response = await api.patch(
  //       `/api/v1/admin/user/update/${individualUser?.slug}`,
  //       updatedUser,
  //     );

  //     if (response.data) {
  //       toast.success("User updated successfully!");

  //       // Refresh users list from local state manipulation
  //       const updatedUsers = users?.map((user) => {
  //         if (user.slug === individualUser?.slug) {
  //           return {
  //             ...user,
  //             name: values.name,
  //             email: values.email,
  //             phoneNumber: values.phone,
  //             city: values.city,
  //           };
  //         }
  //         return user;
  //       });
  //       setUsers(updatedUsers);

  //       setIsModalOpen(false);
  //       resetForm();
  //     } else {
  //       // Handle API error
  //       const errorMessage = response.error || "Cannot update user.";

  //       toast.error(errorMessage);
  //     }
  //   } catch (error) {
  //     console.error("Update user error:", error);
  //     const errorMessage =
  //       error instanceof Error
  //         ? error.message
  //         : "An unexpected error occurred. Please try again.";
  //     console.error("Error message:", errorMessage);
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };

  useEffect(() => {
    getUsers();
  }, [currentPage, searchInput]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">Users</h1>
      </div>

      <div>
        <div>
          <SearchInput onSearch={(value) => setSearchInput(value)} />
        </div>
        <div className="py-8">
          {loading?.fetchUsers ? (
            <TableSkeleton
              rows={10}
              columns={columns.length}
            />
          ) : (
            <CustomTable
              columns={columns}
              data={users}
              itemsPerPage={pageLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalRecords={totalRecords}
              actions={(row) => {
                return (
                  <div className="flex gap-2 justify-center items-center">
                    <FaEye
                      onClick={() => {
                        router.push(`/dashboard/users/${row.slug}`);
                      }}
                    />
                    {/* <FaRegEdit
                      onClick={() => {
                        setIndividualUser(row);
                        setIsModalOpen(true);
                      }}
                    /> */}
                    {/* <div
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
                    </div> */}
                  </div>
                );
              }}
            />
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {isModalOpen && (
        <AddUserModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={individualUser ? handleEditUser : handleSubmit}
          individualUser={individualUser || null}
          setIndividualUser={setIndividualUser}
        />
      )}
      {sureModalOpen && (
        <AreYouSureModal
          onClose={() => setSureModalOpen(false)}
          onConfirm={handleBlockUnblock}
          loading={loading.blockUnblock}
          message={`Are you sure you want to ${isBlockedByAdmin ? "unblock" : "block"} this user?`}
        />
      )}
    </div>
  );
}
