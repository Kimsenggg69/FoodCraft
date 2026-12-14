import React from 'react';

export const RestaurantCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm animate-pulse flex flex-col justify-between">
      {/* Cover Skeleton */}
      <div className="h-52 w-full bg-stone-200" />

      {/* Body Skeleton */}
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-5 bg-stone-200 rounded-md w-3/4" />
            <div className="h-3.5 bg-stone-100 rounded-md w-1/2" />
          </div>
          <div className="h-6 w-14 bg-stone-200 rounded-xl" />
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 bg-stone-200 rounded w-16" />
          <div className="h-4 bg-stone-200 rounded w-12" />
          <div className="h-4 bg-stone-200 rounded w-20" />
        </div>

        {/* Dish Previews Skeleton */}
        <div className="pt-3 border-t border-stone-100 space-y-2">
          <div className="h-3 bg-stone-100 rounded w-24" />
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-stone-50">
            <div className="w-10 h-10 rounded-xl bg-stone-200 shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3.5 bg-stone-200 rounded w-2/3" />
              <div className="h-3 bg-stone-100 rounded w-12" />
            </div>
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="h-10 bg-stone-200 rounded-2xl w-full" />
      </div>
    </div>
  );
};

export const DishCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-3.5 border border-stone-200 animate-pulse flex gap-3.5">
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-stone-200 rounded w-3/4" />
        <div className="h-3 bg-stone-100 rounded w-full" />
        <div className="h-3 bg-stone-100 rounded w-2/3" />
        <div className="pt-2 flex items-center justify-between">
          <div className="h-5 bg-stone-200 rounded w-16" />
          <div className="h-7 bg-stone-200 rounded-lg w-20" />
        </div>
      </div>
      <div className="w-24 h-24 rounded-xl bg-stone-200 shrink-0" />
    </div>
  );
};

export const OrderItemSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-stone-200 animate-pulse space-y-3">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="h-4 bg-stone-200 rounded w-32" />
          <div className="h-3 bg-stone-100 rounded w-20" />
        </div>
        <div className="h-6 w-24 bg-stone-200 rounded-full" />
      </div>
      <div className="h-3 bg-stone-100 rounded w-3/4" />
      <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
        <div className="h-5 bg-stone-200 rounded w-16" />
        <div className="h-8 bg-stone-200 rounded-xl w-24" />
      </div>
    </div>
  );
};
