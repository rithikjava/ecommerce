const ProductSkeleton = () => {
  return (
    <div className="card">
      <div className="skeleton h-48 mb-4 rounded-lg"></div>
      <div className="skeleton h-4 mb-2 w-20 rounded"></div>
      <div className="skeleton h-5 mb-3 rounded"></div>
      <div className="skeleton h-4 mb-4 w-24 rounded"></div>
      <div className="flex space-x-2">
        <div className="skeleton h-10 flex-1 rounded"></div>
        <div className="skeleton h-10 w-10 rounded"></div>
      </div>
    </div>
  );
};

const CartSkeleton = () => {
  return (
    <div className="card mb-4">
      <div className="flex space-x-4">
        <div className="skeleton w-24 h-24 rounded"></div>
        <div className="flex-1">
          <div className="skeleton h-4 mb-2 w-32"></div>
          <div className="skeleton h-4 mb-4 w-24"></div>
          <div className="skeleton h-4 w-20"></div>
        </div>
      </div>
    </div>
  );
};

export { ProductSkeleton, CartSkeleton };
