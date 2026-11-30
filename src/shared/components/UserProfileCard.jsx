"use client";
import React from "react";
import { FaUser } from "react-icons/fa";

export default function UserProfileCard({ userData }) {
  return (
    <div className="bg-gray-100 rounded-lg shadow p-4 flex items-center gap-4 max-w-md">
      <div className="relative">
        <FaUser className="h-16 w-16 text-gray-400 rounded-full" />
      </div>

      <div className="flex-1">
        <div className="text-xs bg-gray-100 py-1 rounded-full text-gray-700">
          ID: {userData?._id}
        </div>
        <div className="text-lg font-semibold">{userData?.name}</div>
        <div className="text-sm text-gray-500">{userData?.email}</div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-3 text-xs text-slate-600 shadow-sm">
            <p className="font-semibold text-slate-900">Slug</p>
            <p className="mt-1 text-sm text-slate-500 wrap-break-word">
              {userData?.slug || "Not available"}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-3 text-xs text-slate-600 shadow-sm">
            <p className="font-semibold text-slate-900">Websites</p>
            <p className="mt-1 text-sm text-slate-500">
              {userData?.websites?.length || 0}
            </p>
          </div>
        </div>

        <div className="mt-3 flex gap-2 flex-wrap items-center">
          <div className="text-xs bg-gray-100 py-1 rounded-full text-gray-700">
            Joined : {new Date(userData?.createdAt).toLocaleString()}
          </div>
          <span
            className={`items-center gap-2 px-3 py-0.5 rounded-full text-xs font-semibold ${
              userData?.isBlockedByAdmin === true
                ? "bg-red-600 text-white"
                : "bg-green-600 text-white"
            }`}
          >
            {userData?.isBlockedByAdmin ? "Blocked" : "Active"}
          </span>
        </div>
      </div>
    </div>
  );
}
