import {
  CalendarDays,
  DollarSign,
  Globe,
  Hotel,
  Image,
  Landmark,
  MapPin,
  Notebook,
  Pizza,
  Plane,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTripId } from "../../Hooks/useTripId";
import { getCoordinates } from "../../Services/getCityCordinates";
import ComponentError from "../ComponentError";
import LeafletMapOverview from "../LeafletMapOverview";
import OverviewContent from "../overviewContent";
import TabContentPlaceholder from "./TabContentPlaceholder";
export default function Overview() {
  const [position, setPosition] = useState([]);
  const trip = useTripId();
  useEffect(() => {
    async function getPos() {
      const { lat, lng } = await getCoordinates(trip.city);
      if ((lat, lng)) setPosition([lat, lng]);
      console.log(lat, lng);
    }
    getPos();
  }, [trip.city]);

  return (
    <div className="">
      <div className="grid grid-cols-2 gap-4">
        <div className=" flex flex-col gap-4 border border-gray-200 shadow-primary-s rounded-lg p-5">
          <h2 className="font-medum text-2xl">Overview</h2>
          <OverviewContent
            icon={<MapPin className="text-secondary" />}
            property={trip.city}
            propertName="Destination"
          />
          <OverviewContent
            icon={<Globe className="text-secondary" />}
            property={trip.country}
            propertName="Country"
          />
          <OverviewContent
            icon={<CalendarDays className="text-secondary" />}
            property={trip.duration}
            propertName="Duration"
          />
          <OverviewContent
            icon={<Users className="text-secondary" />}
            property={trip.companions}
            propertName="Companions"
          />
          <OverviewContent
            icon={<DollarSign className="text-secondary" />}
            property={trip.budget}
            propertName="Budget"
          />
          <OverviewContent
            icon={<Plane className="text-secondary" />}
            property={trip.transportation}
            propertName="Transportation"
          />
        </div>
        <div className="w-full gap-2 h-full rounded-lg p-4 border-gray-200 shadow-primary-s">
          {position.length > 0 && <LeafletMapOverview position={position} />}
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {trip.hotels?.length > 0 ? (
          <TabContentPlaceholder
            icon={<Hotel color="#2563eb" />}
            Title="Hotels"
          />
        ) : (
          <ComponentError
            buttontext="addHotel"
            text="No hotels yet. Add hotels to keep your trip organized"
            title="Hotels"
            icon={<Hotel />}
          />
        )}
        {trip.foods?.length > 0 ? (
          <TabContentPlaceholder
            icon={<Pizza color="#2563eb" />}
            Title="Foods"
          />
        ) : (
          <ComponentError
            buttontext="addFood"
            text="No Food item added yet. Add food items to keep your trip organized"
            title="Food"
            icon={<Pizza />}
          />
        )}
        {trip.expenses?.length > 0 ? (
          <TabContentPlaceholder
            icon={<DollarSign color="#2563eb" />}
            Title="Expenses"
          />
        ) : (
          <ComponentError
            buttontext="addExpenses"
            text="No Expenses added yet. Add food items to keep your trip organized"
            title="Expenses"
            icon={<DollarSign />}
          />
        )}
        {trip.journals?.length > 0 ? (
          <TabContentPlaceholder
            icon={<Notebook color="#2563eb" />}
            Title="Journal"
          />
        ) : (
          <ComponentError
            buttontext="addJournal"
            text="No Journal added yet. Add food items to keep your trip organized"
            title="Journal"
            icon={<Notebook />}
          />
        )}
        {trip.photos?.length > 0 ? (
          <TabContentPlaceholder
            icon={<Image color="#2563eb" />}
            Title="Photos"
          />
        ) : (
          <ComponentError
            buttontext="addPhotos"
            text="No Photos added yet. Add food items to keep your trip organized"
            title="Photos"
            icon={<Image />}
          />
        )}
        {trip.places?.length > 0 ? (
          <TabContentPlaceholder
            icon={<Landmark color="#2563eb" />}
            Title="Places"
          />
        ) : (
          <ComponentError
            buttontext="addPlaces"
            text="No Landmark added yet. Add food items to keep your trip organized"
            title="Places"
            icon={<Landmark />}
          />
        )}{" "}
      </div>
    </div>
  );
}
