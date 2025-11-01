export default function ContentCard({ data }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Watching':
        return 'bg-blue-100 text-blue-800';
      case 'Plan to Watch':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
  <div className="p-5 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 border border-gray-100 hover:border-purple-200 group flex flex-col justify-between items-stretch w-full min-h-[180px] h-[180px]">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-bold group-hover:text-purple-600 transition-colors duration-300">{data.title}</h3>
          <div className="flex gap-2 mt-1">
            <span className="px-2 py-1 rounded bg-gray-100 text-gray-700 text-xs flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></svg>
              {data.genre}
            </span>
            <span className="px-2 py-1 rounded bg-pink-100 text-pink-700 text-xs flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
              {data.platform}
            </span>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(data.status)}`}>{data.status}</span>
      </div>
      {data.is_tv && (
        <div className="text-sm text-gray-600 mb-2">
          <svg className="w-4 h-4 inline mr-1" fill="currentColor" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="2"/><rect x="4" y="11" width="16" height="2"/><rect x="4" y="16" width="10" height="2"/></svg>
          Episodes: {data.episodes_watched}/{data.total_episodes}
        </div>
      )}
      <div className="flex items-center mt-2">
        {(() => {
          const safeRating = Math.max(0, Math.floor(Number(data.rating)) || 0);
          return safeRating > 0 ? (
            [...Array(safeRating)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))
          ) : (
            <span className="text-gray-400 text-sm italic">No rating</span>
          );
        })()}
      </div>
    </div>
  );
}


