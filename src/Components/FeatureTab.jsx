import { useTripContext } from "../Context/TripsContext";

const Tabs = [
  "Overview",
  "Places",
  "Photos",
  "Expenses",
  "Journal",
  "Hotels",
  "Foods",
];

export default function FeatureTab({Tabs}) {
  const { currentTab, dispatch } = useTripContext();
  return (
    <div className=" border-gray-200 border-b-3  flex justify-between mt-7 font-medium font-secondary  text-secondary">
      {Tabs.map((tab, index) => (
        <div
          onClick={() => dispatch({ type: "updateCurrentTab", payload: tab })}
          key={index}
          className={`${currentTab === tab ? "border-primary border-b-3 pb-2" : "cursor-pointer"}`}
        >
          {tab}
        </div>
      ))}
    </div>
  );
}
