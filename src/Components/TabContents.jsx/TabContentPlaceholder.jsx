import { Pencil } from "lucide-react";

export default function TabContentPlaceholder({
  icon,
  Title,
  onClick,
  children,
}) {
  return (
    <div className="p-4 shadow-primary-s border rounded-lg border-gray-200">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <div>{icon}</div>
          <h3 className="font-medium text-[1.2rem]">{Title}</h3>
        </div>
        <div>{children}</div>
        <div className="relative">
          <button
            className="p-2 w-25 rounded-md text-primary shadow-primary-s font-medium"
            onClick={onClick}
          >
            Edit
          </button>
          <Pencil className="text-primary absolute top-[25%] left-[5%]" />
        </div>
      </div>
    </div>
  );
}
