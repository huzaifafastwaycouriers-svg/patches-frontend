"use client";

import { useEffect, useState } from "react";

import { api } from "@/src/lib/api";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";
// import AddUserModal from "../../../shared/Modal/AddUserModal";
// import AreYouSureModal from "../../../shared/Modal/AreYouSureModal";
// import CustomTable from "../../../shared/components/CustomTable";
// import SearchInput from "../../../shared/components/SearchInput";
// import TableSkeleton from "../../../shared/components/TableSkeleton";
import CustomTable from "../../../../../shared/components/CustomTable";
import TableSkeleton from "../../../../../shared/components/TableSkeleton";
import CustomButton from "../../../../../shared/components/CustomButton";

export default function Page() {
  const { id: categoryId } = useParams();

  const [subCategories, setSubCategories] = useState(null);

  const [loading, setLoading] = useState({
    blockUnblock: false,
    fetchSubCat: true,
  });

  //   const [individualUser, setIndividualUser] = useState(null);
  //   const [isModalOpen, setIsModalOpen] = useState(false);
  //   const [currentPage, setCurrentPage] = useState(1);
  //   const [totalRecords, setTotalRecords] = useState(0);
  //   const [searchInput, setSearchInput] = useState("");
  //   const [sureModalOpen, setSureModalOpen] = useState(false);
  //   const [isBlockedByAdmin, setIsBlockedByAdmin] = useState(false);

  //   const [slug, setSlug] = useState("");

  const router = useRouter();

  const getSubCategories = async () => {
    setLoading((prev) => ({ ...prev, fetchSubCat: true }));
    try {
      const response = await api.get(
        `/api/v1/admin/subcategories/${categoryId}`,
      );
      setSubCategories(response?.data || []);
    } catch (error) {
      toast.error("Error fetching users:", error);
    }
    setLoading((prev) => ({ ...prev, fetchSubCat: false }));
  };

  const columns = [
    { header: "ID", accessor: "_id", width: 30 }, // 10% width
    { header: "Slug", accessor: "slug", width: 30 }, // 30% width
    { header: "Title", accessor: "title", width: 40 }, // 30% width
  ];

  //   const handleSubmit = async (values, { setSubmitting, resetForm }) => {
  //     const newUser = {
  //       name: values.name,
  //       email: values.email,
  //       phoneNumber: values.phone,
  //       password: values.password,
  //       confirmPassword: values.confirmPassword,
  //       city: values.city,
  //     };

  //     try {
  //       const response = await api.post("/api/v1/admin/user/create", newUser);
  //       if (response.data) {
  //         toast.success("User created successfully!");

  //         // Refresh users list from API instead of local state manipulation
  //         getUsers();

  //         setIsModalOpen(false);
  //         resetForm();
  //       } else {
  //         // Handle API error
  //         const errorMessage = response.error || "Cannot create user.";

  //         toast.error(errorMessage);
  //       }
  //     } catch (error) {
  //       console.error("Create user error:", error);
  //       const errorMessage =
  //         error instanceof Error
  //           ? error.message
  //           : "An unexpected error occurred. Please try again.";
  //       console.error("Error message:", errorMessage);
  //     } finally {
  //       setSubmitting(false);
  //     }
  //   };

  useEffect(() => {
    getSubCategories();
  }, []);

  return (
    // <div></div>
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">Sub Categories</h1>
      </div>

      <div>
        <div className="py-8">
          {loading?.fetchSubCat ? (
            <TableSkeleton
              rows={10}
              columns={columns.length}
            />
          ) : (
            <CustomTable
              columns={columns}
              data={subCategories}
              actions={(row) => {
                return (
                  <div className="flex gap-2 justify-center items-center">
                    <FaEye
                      onClick={() =>
                        router.push(`${categoryId + "/" + row._id}`)
                      }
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
      {/* {isModalOpen && (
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
      )} */}
    </div>
  );
}
