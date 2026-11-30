export default function TableSkeleton({ rows = 5, columns = 5 }) {
  return (
    <div className="w-full animate-pulse">
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full">
          {/* Header Skeleton */}
          <thead className="bg-gray-100">
            <tr>
              {Array.from({ length: columns }).map((_, index) => (
                <th
                  key={index}
                  className="px-6 py-4"
                >
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body Skeleton */}
          <tbody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-t border-gray-200"
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4"
                  >
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
