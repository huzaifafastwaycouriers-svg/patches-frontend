"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import UserProfileCard from "../../../../shared/components/UserProfileCard";
import CustomButton from "../../../../shared/components/CustomButton";
import AddWebsiteModal from "../../../../shared/Modal/AddWebsiteModal";
import { api } from "@/src/lib/api";

export default function page() {
  const { slug: userSlug } = useParams();

  const [modalOpen, setModalOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState({
    loading: false,
    fetchUser: false,
  });

  const getUserDetail = async () => {
    setLoading((prev) => ({ ...prev, fetchUser: true }));
    try {
      const response = await api.get(`/api/v1/admin/user/${userSlug}`);
      if (response.data) {
        setUserData(response.data);
      }
    } catch (error) {
      toast.error("Error fetching user details.");
      console.error(error);
    }
    setLoading((prev) => ({ ...prev, fetchUser: false }));
  };

  useEffect(() => {
    if (userSlug) {
      getUserDetail();
    }
  }, [userSlug]);

  const websiteCount = userData?.websites?.length || 0;

  return (
    <div className="space-y-8 bg-red-300">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            User profile
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            {userData?.name || "User details"}
          </h1>
          <p className="max-w-2xl text-sm text-slate-500">
            View and manage this user’s account, website access and activity.
          </p>
        </div>

        <CustomButton
          onClick={() => setModalOpen(true)}
          size="lg"
          className="whitespace-nowrap"
        >
          Create website
        </CustomButton>
      </div>

      <div className="">
        <div className="space-y-6">
          <UserProfileCard userData={userData} />
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Websites
                </h2>
                <p className="text-sm text-slate-500">
                  A list of websites this user has created.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                {websiteCount} total
              </span>
            </div>
          </div>

          {loading.fetchUser ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm text-center text-slate-500">
              Loading user websites...
            </div>
          ) : websiteCount > 0 ? (
            <div className="grid gap-4">
              {userData.websites.map((website) => (
                <div
                  key={website._id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <p className="text-base font-semibold text-slate-900">
                        {website.domain || website.name || "Untitled website"}
                      </p>
                      <p className="text-sm text-slate-500 wrap-break-word">
                        {website.domain}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        website.isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {website.isActive ? "Live" : "Inactive"}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        Created
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        {website.createdAt
                          ? new Date(website.createdAt).toLocaleDateString()
                          : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        Slug
                      </p>
                      <p className="mt-1 text-sm text-slate-700 wrap-break-word">
                        {website.slug || website.domain?.split(".")[0] || "—"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
              <p className="font-semibold text-slate-900">No websites yet</p>
              <p className="mt-2 text-sm">
                This user has not created any websites. Use the button above to
                add one.
              </p>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <AddWebsiteModal
          userId={userData?._id}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
