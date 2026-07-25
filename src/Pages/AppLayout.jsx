import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddTrip from "./AddTrip";
import Dashboard from "./Dashboard";
import Gallery from "./Gallery";
import MyTrips from "./MyTrips";
import PageNotFound from "./PageNotFound";
import Statistics from "./Statistics";
import Tripcard from "./TripDetails";
import BucketList from "./BucketList";
import DashboardLayout from "../Layout/DashboardLayout";
import Maps from "./Maps";
import LoginPage from "./LoginPage";

export default function AppLayout() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="mytrips" element={<MyTrips />} />
          <Route path="addtrips" element={<AddTrip />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="mytrips/:id" element={<Tripcard />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="maps" element={<Maps />} />
          <Route path="bucket" element={<BucketList />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
        <Route path="login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
