import CustomButton from "../components/CustomButton";

export default function ShowConSub({
  onClose,
  onStatusChange,
  loading = false,
  data = {},
}) {
  const fullName = [data.firstName, data.lastName].filter(Boolean).join(" ");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 bg-black p-6">
          <h2 className="text-xl font-semibold text-white">
            Contact Submission
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-2xl leading-none text-gray-300 transition-colors hover:text-white"
          >
            &times;
          </button>
        </div>

        <div className="space-y-4 p-6 text-sm text-gray-700">
          <div>
            <p className="font-semibold text-gray-900">Name</p>
            <p>{fullName || "-"}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Email</p>
            <p>{data.email || "-"}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Phone Number</p>
            <p>{data.phoneNumber || "-"}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Message</p>
            <p className="whitespace-pre-wrap">{data.message || "-"}</p>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <CustomButton
              onClick={() => onStatusChange("contacted")}
              disabled={loading}
            >
              Contacted
            </CustomButton>
            <CustomButton
              onClick={() => onStatusChange("cancelled")}
              variant="outline"
              disabled={loading}
            >
              Rejected
            </CustomButton>
            <CustomButton
              onClick={onClose}
              variant="outline"
              disabled={loading}
            >
              Exit
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
}
