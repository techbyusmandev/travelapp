import {
  Bookmark,
  ChartColumn,
  Home,
  Images,
  Map,
  Plane,
  PlusCircle,
} from "lucide-react";
import { RiPlaneFill } from "react-icons/ri";
import NavbarLinks from "./NavbarLinks";
export default function Navbar() {
  return (
    <div className="bg-background p-6 flex flex-col gap-10 rounded-radius-primary h-">
      <div className="flex gap-4">
        <RiPlaneFill size={30} className="text-primary" />
        <h1 className="font-bold text-[20px]">TravelLog</h1>
      </div>
      <div className="flex flex-col gap-6">
        <NavbarLinks path="/" Icon={<Home />} LinkTitle="Dashboard" />
        <NavbarLinks path="/mytrips" Icon={<Plane />} LinkTitle="My Trips" />
        <NavbarLinks path="/maps" Icon={<Map />} LinkTitle="Maps" />
        <NavbarLinks
          path="addtrips"
          Icon={<PlusCircle />}
          LinkTitle="Add Trip"
        />
        <NavbarLinks
          path="bucket"
          Icon={<Bookmark />}
          LinkTitle="Bucket List"
        />
        <NavbarLinks path="gallery" Icon={<Images />} LinkTitle="Photos" />
        <NavbarLinks
          path="statistics"
          Icon={<ChartColumn />}
          LinkTitle="Statistics"
        />
      </div>
    </div>
  );
}
