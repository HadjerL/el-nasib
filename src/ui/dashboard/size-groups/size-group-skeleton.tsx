// src/ui/dashboard/size-groups/size-group-card-skeleton.tsx
export default function SizeGroupCardSkeleton() {
  return (
    <div className="grid w-full grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 place-items-center gap-4 pt-8 animate-pulse">
        {
            [...Array(5)].map((_, index) => (
                <div key={index} className="relative w-full h-full min-h-[120px]">
                    {/* Folder Container */}
                    <div className="bg-gray-50 rounded-b-lg shadow-md relative">
                
                        <div>
                            {/* Folder Tab */}
                            <div className="absolute -top-4 left-0 bg-gray-200 rounded-t-lg rounded-b-none px-4 py-1 shadow-sm">
                                <h3 className="h-2 w-12 bg-gray-200"></h3>
                            </div>
                            <div className="h-24 w-full"></div>
                        </div>
                        {/* Folder Content */}
                    </div>
                    <div className="absolute bottom-4 right-0 pt-6 pb-4 px-3 flex flex-col gap-4 items-center">
                        <div className="flex flex-row gap-2 justify-end items-end w-full mt-4">
                            <div className="h-6 w-6 bg-gray-100 rounded" />
                            <div className="h-6 w-6 bg-gray-100 rounded" />
                        </div>
                    </div>
                </div>
            ))
        }
    </div>
  );
}
