"use client";

import CustomButton from "@/src/shared/components/CustomButton";
export default function ShowWebsiteInfoModal({
  onClose,
  data = {},
  loading = false,
  onSubmit = () => {},
}) {
  const websiteInformationData = [
    { key: "Domain", value: data?.domain },
    { key: "Shop Name", value: data?.shopName },
    { key: "Address", value: data?.address },
    { key: "Business Number", value: data?.businessNumber },
    { key: "User Name", value: data?.userId?.name },
    { key: "User Email", value: data?.userId?.email },
    { key: "User Phone Number", value: data?.userId?.phoneNumber },
  ];
  return (
    <div>
      <div className="fixed inset-0 backdrop-blur-xs flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 transform transition-all duration-300 scale-100">
          <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-black">
            <h2 className="text-xl font-semibold text-white">
              Website Information
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="p-6 max-h-96 overflow-y-visible ">
            <div>
              <table className="w-full border-collapse">
                <tbody>
                  {websiteInformationData.map((item, index) => (
                    <tr key={index}>
                      <td className="border border-black px-4 py-3 font-semibold bg-gray-50 w-1/3">
                        {item.key}
                      </td>
                      <td className="border border-black px-4 py-3">
                        {item.value || "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4 float-right mb-4">
                <CustomButton
                  onClick={() => onSubmit(data?._id)}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Accept Request"}
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
