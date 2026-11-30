"use client";

import { useRouter } from "next/navigation";
import { FaEye } from "react-icons/fa";
import CustomTable from "@/src/shared/components/CustomTable";

const AVAILABLE_PAGES = [
  { slug: "pvc", title: "PVC Patches" },
  { slug: "embroidered", title: "Embroidered Patches" },
  { slug: "leather", title: "Leather Patches" },
  { slug: "printed", title: "Printed Patches" },
  { slug: "woven", title: "Woven Patches" },
  { slug: "chenille", title: "Chenille Patches" },
  { slug: "home-page", title: "Home Page" },
  { slug: "application", title: "Application" },
  { slug: "how-it-works", title: "How It Works" },
];

export default function Page() {
  const router = useRouter();
  const columns = [
    { header: "Title", accessor: "title", width: 60 },
    { header: "Slug", accessor: "slug", width: 40 },
  ];

  return (
    <main className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900">Pages</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage available pages</p>
      </div>

      <CustomTable
        columns={columns}
        data={AVAILABLE_PAGES}
        totalRecords={AVAILABLE_PAGES.length}
        actions={(row) => (
          <button
            type="button"
            aria-label={`View ${row.title}`}
            title="View page details"
            onClick={() => router.push(`/dashboard/cms/pages/${row.slug}`)}
            className="mx-auto flex cursor-pointer items-center justify-center text-lg text-gray-700 transition hover:text-black"
          >
            <FaEye aria-hidden="true" />
          </button>
        )}
      />
    </main>
  );
}
