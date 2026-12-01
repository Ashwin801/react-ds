// Reusable loading placeholder grid shown while fetching data
function SkeletonGrid({ count = 6 }) {
  const items = Array.from({ length: count });

  return (
    <div className="movies-grid">
      {items.map((_, index) => (
        <div key={index} className="skeleton-card" />
      ))}
    </div>
  );
}

export default SkeletonGrid;
