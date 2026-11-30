import CustomButton from "../components/CustomButton";
export default function OrderCompletedModal({
  onClose,
  onConfirm,
  loading = false,
  message = "user",
}) {
  return (
    <div>
      return (
      <div>
        <div className="fixed inset-0  backdrop-blur-xs flex items-center justify-center z-50 p-4">
          {" "}
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 transform transition-all duration-300 scale-100">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-black">
              <h2 className="font-raleway text-md  md:text-xl font-semibold text-white">
                Order Completed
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
            <div className="bg-white p-6">
              <p className="text-gray-700 mb-6 text-sm font-poppins">
                {" "}
                {message}
              </p>
              <div className="flex flex-col md:flex-row gap-1.5 justify-end">
                <CustomButton
                  onClick={onConfirm}
                  disabled={loading}
                  className="max-sm:text-[11px]"
                >
                  Continue Shipping
                </CustomButton>
                <CustomButton
                  onClick={onClose}
                  variant="outline"
                  disabled={loading}
                >
                  No
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      );
    </div>
  );
}
