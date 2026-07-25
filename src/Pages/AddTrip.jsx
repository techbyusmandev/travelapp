import AddTripForm from "../Forms/addTripForm";
import { Lightbulb } from "lucide-react";
export default function AddTrip() {
  return (
    <div>
      <div>
        <AddTripForm />
        <div className="rounded-lg bg-background p-4 mt-4 mb-4">
          <div className="flex gap-4 items-start">
            <Lightbulb size={30} className="text-primary" />
            <div>
              <p className="text-primary font-medium">
                You can Always Add more Details
              </p>
              <p className="text-secondary text-[0.9rem]">
                Don't worry if you don't have all the information now.You can
                update your trip detail anytime later.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
