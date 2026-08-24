export default function Loading() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card-base">
              <div className="aspect-square shimmer-bg" />
              <div className="p-4">
                <div className="h-4 w-3/4 shimmer-bg rounded mb-2" />
                <div className="h-5 w-1/3 shimmer-bg rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
