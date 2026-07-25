import { Building2, CalendarDays, Globe, Plane } from "lucide-react";
import Heading from "../Components/Heading";
import TripViewCard from "../Components/TripViewCard";
import { useTripContext } from "../Context/TripsContext";
import {
  getBudgetPerMonth,
  getStatistic,
  getStatsforTripYear,
  getTopDestinations,
  getTripsByContinent,
} from "../Utils/getTripStatistic";
import {
  Bar,
  BarChart,
  Legend,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  Pie,
  Cell,
  ResponsiveContainer,
  Line,
  CartesianGrid,
  LineChart,
} from "recharts";

const COLORS = [
  "#5B4CFF",
  "#8B7CFF",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#EF4444",
];
export default function Statistics() {
  const { trips } = useTripContext();
  const { numCountries, numbTrips, numbCity } = getStatistic(trips);
  const totalDays = trips.reduce((acc, trip) => acc + trip.days, 0);
  const data2 = getStatsforTripYear(trips);
  const continentdata = getTripsByContinent(trips);
  const budgetData = getBudgetPerMonth(trips);
  const topDestData = getTopDestinations(trips);
  console.log(topDestData);
  console.log(budgetData);
  return (
    <div>
      <Heading text="Statistics" />
      <div className="grid grid-cols-4 gap-4 mt-4">
        <TripViewCard
          icon={<Plane size={30} className="text-primary" />}
          type="Trips"
          typeval={numbTrips}
        />
        <TripViewCard
          icon={<Globe size={30} className="text-green-300" />}
          type="Countries"
          typeval={numCountries}
        />
        <TripViewCard
          icon={<Building2 size={30} className="text-pink-300" />}
          type="Cities"
          typeval={numbCity}
        />
        <TripViewCard
          icon={<CalendarDays size={30} className="text-yellow-300" />}
          type="Days Traveled"
          typeval={totalDays}
        />
      </div>
      <div className="mt-8">
        <h2 className="font-bold text-2xl mb-4 font-secondary text-heading">
          Trips By Year
        </h2>
        <div className="grid grid-cols-2 gap-5">
          <BarChart width="100%" height={300} data={data2}>
            <XAxis dataKey="Year" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="trip" fill="#5B4CFF" />
          </BarChart>
          <div>
            <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-heading">
                Continents Visited
              </h2>
              <div className="h-64 ">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={continentdata}
                      dataKey="value"
                      nameKey="continent"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {continentdata.map((entry, index) => (
                        <Cell
                          key={entry.continent}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend
                      layout="vertical"
                      verticalAlign="middle"
                      align="right"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 mt-15 gap-8">
          <div>
            <h2 className="text-lg mb-3 font-semibold text-heading">
              Continents Visited
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={budgetData}>
                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="budget"
                  stroke="#5B4CFF"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-lg mb-5">Top Destinations</h3>
            {topDestData.map((item, index) => (
              <div
                key={item.destination}
                className="flex justify-between items-center py-3 border-b last:border-none"
              >
                <div className="flex gap-3">
                  <span className="font-semibold text-gray-500">
                    {index + 1}.
                  </span>

                  <span>{item.destination}</span>
                </div>

                <span className="text-primary font-semibold">
                  {item.value} Trips
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
