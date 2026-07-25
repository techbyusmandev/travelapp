import { createContext, useContext, useReducer } from "react";
import { getTripDuration } from "../Utils/getTripStatistic";

const TripContext = createContext();

const tripInitialState = {
  trips: [
    {
      id: "1",
      destination: "Paris",
      country: "France",
      city: "Paris",
      startDate: "2024-08-15",
      endDate: "2024-08-20",
      Continent: "Europe",
      budget: 1800,
      rating: 5,
      companions: 3,
      duration: 30,
      places: [],
      transportation: "train",
      notes: "Waiting for this trip.",
      cover:
        "https://images.pexels.com/photos/30297579/pexels-photo-30297579.jpeg?_gl=1*13dlxu7*_ga*NTQ2MDQyNjU0LjE3ODE5NzAxOTA.*_ga_8JE65Q40S6*czE3ODM2OTU1NTAkbzMkZzEkdDE3ODM2OTU2MTckajU0JGwwJGgw",
      photos: [
        {
          id: 1,
          photo:
            "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=820&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
          id: 2,
          photo:
            "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
          id: 3,
          photo:
            "https://images.unsplash.com/photo-1473951574080-01fe45ec8643?q=80&w=904&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
          id: 4,
          photo:
            "https://images.unsplash.com/photo-1491557345352-5929e343eb89?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
          id: 5,
          photo:
            "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
      ],
    },
    {
      id: "2",
      destination: "Karachi",
      country: "Pakistan",
      city: "Karachi",
      startDate: "2025-05-15",
      endDate: "2025-05-25",
      Continent: "Asia",
      budget: 2500,
      companions: 2,
      rating: 4,
      duration: 10,
      cover:
        "https://images.pexels.com/photos/14851042/pexels-photo-14851042.jpeg?_gl=1*7ggyw8*_ga*NTQ2MDQyNjU0LjE3ODE5NzAxOTA.*_ga_8JE65Q40S6*czE3ODM2OTU1NTAkbzMkZzEkdDE3ODM2OTU4MDYkajM3JGwwJGgw",
      transportation: "Flight",
      notes: "I am going to visit Karachi Soon.",
      photos: [],
      places: [],
    },
    {
      id: "3",
      destination: "Berlin",
      country: "Germany",
      city: "Berlin",
      Continent: "Europe",
      startDate: "2026-06-15",
      endDate: "2026-06-25",
      budget: 3000,
      companions: 4,
      transportation: "Flight",
      rating: 3,
      duration: 20,
      cover:
        "https://images.pexels.com/photos/30297579/pexels-photo-30297579.jpeg?_gl=1*1dko0j*_ga*NTQ2MDQyNjU0LjE3ODE5NzAxOTA.*_ga_8JE65Q40S6*czE3ODM3NTAyNzIkbzUkZzEkdDE3ODM3NTAzMjckajUkbDAkaDA",
      notes: "I am going to visit Berlin Soon.",
      photos: [],
      places: [],
    },
    {
      id: "4",
      destination: "Tehran",
      country: "Iran",
      city: "Tehran",
      Continent: "Asia",
      startDate: "2026-08-15",
      endDate: "2026-08-25",
      budget: 2000,
      companions: 4,
      transportation: "Bus",
      rating: 3,
      duration: 20,
      cover:
        "https://images.pexels.com/photos/30297579/pexels-photo-30297579.jpeg?_gl=1*1dko0j*_ga*NTQ2MDQyNjU0LjE3ODE5NzAxOTA.*_ga_8JE65Q40S6*czE3ODM3NTAyNzIkbzUkZzEkdDE3ODM3NTAzMjckajUkbDAkaDA",
      notes: "I am going to visit Berlin Soon.",
      photos: [],
      places: [],
    },
  ],
  searchQuery: "",
  sortQuery: "",
  filterQuery: "All Status",
  filterbyTags: "All",
  currentTab: "Overview",
  isModalOpen: false,
  editing: null,
  bucketList: [],
  filterBucket: "all",
  filterMapStatus: "all",
};

function TripProvider({ children }) {
  const tripReducer = function (state, action) {
    switch (action.type) {
      case "setQuery":
        return {
          ...state,
          searchQuery: action.payload,
        };

      case "filterByQuery":
        return { ...state, filterQuery: action.payload };

      case "sorttrip":
        return { ...state, sortQuery: action.payload };

      case "filtertags":
        return {
          ...state,
          filterbyTags: action.payload,
        };
      case "createTrip":
        return {
          ...state,
          trips: [...state.trips, action.payload],
        };
      case "updateCurrentTab":
        return {
          ...state,
          currentTab: action.payload,
        };

      case "uploadPhotos":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  photos: [
                    ...(trip.photos || []),
                    { photo: action.payload.photo, id: action.payload.photoId },
                  ],
                }
              : trip,
          ),
        };
      case "deletePhotos":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  photos: trip.photos.filter(
                    (photo) => photo.id !== action.payload.photoId,
                  ),
                }
              : trip,
          ),
        };

      case "createPlace":
        return {
          ...state,
          trips: state.trips.map((trip) => {
            if (trip.id === action.payload.id) {
              return {
                ...trip,
                places: [...(trip.places || []), action.payload.place],
              };
            }
            return trip;
          }),
        };

      case "editPlace":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  places: trip.places.map((place) =>
                    place.id === action.payload.place.id
                      ? action.payload.place
                      : place,
                  ),
                }
              : trip,
          ),
        };

      case "deletePlace":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  places: trip.places.filter(
                    (place) => place.id !== action.payload.placeId,
                  ),
                }
              : trip,
          ),
        };

      case "setModal":
        return {
          ...state,
          isModalOpen: action.payload.isTrue,
          editing: action.payload.isEditing,
        };

      case "updateOverView":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? { ...trip, ...action.payload.tripObj }
              : trip,
          ),
        };

      case "addExpense":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  expenses: [...(trip.expenses || []), action.payload.expense],
                }
              : trip,
          ),
        };

      case "editExpense":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  expenses: trip.expenses.map((expense) =>
                    expense.id === action.payload.expense.id
                      ? action.payload.expense
                      : expense,
                  ),
                }
              : trip,
          ),
        };

      case "deleteExpense":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  expenses: trip.expenses.filter(
                    (expense) => expense.id !== action.payload.expense.id,
                  ),
                }
              : trip,
          ),
        };
      case "createJournal":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  journals: [...(trip.journals || []), action.payload.journal],
                }
              : trip,
          ),
        };

      case "editJournal":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  journals: trip.journals.map((journal) =>
                    journal.id === action.payload.journal.id
                      ? action.payload.journal
                      : journal,
                  ),
                }
              : trip,
          ),
        };

      case "deleteJournal":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  journals: trip.journals.filter(
                    (journal) => journal.id !== action.payload.journalId,
                  ),
                }
              : trip,
          ),
        };

      case "createHotel":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  hotels: [...(trip.hotels || []), action.payload.hotel],
                }
              : trip,
          ),
        };

      case "editHotel":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  hotels: trip.hotels.map((hotel) =>
                    hotel.id === action.payload.hotel.id
                      ? action.payload.hotel
                      : hotel,
                  ),
                }
              : trip,
          ),
        };

      case "deleteHotel":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  hotels: trip.hotels.filter(
                    (hotel) => hotel.id !== action.payload.hotel.id,
                  ),
                }
              : trip,
          ),
        };

      case "createFood":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  Foods: [...(trip.Foods || []), action.payload.food],
                }
              : trip,
          ),
        };

      case "editFood":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  Foods: trip.Foods.map((food) =>
                    food.id === action.payload.food.id
                      ? action.payload.food
                      : food,
                  ),
                }
              : trip,
          ),
        };

      case "deleteFood":
        return {
          ...state,
          trips: state.trips.map((trip) =>
            trip.id === action.payload.id
              ? {
                  ...trip,
                  Foods: trip.Foods.filter(
                    (food) => food.id !== action.payload.food.id,
                  ),
                }
              : trip,
          ),
        };

      case "addBucket":
        return {
          ...state,
          bucketList: [...state.bucketList, action.payload],
        };

      case "editBucket":
        return {
          ...state,
          bucketList: state.bucketList.map((bucket) =>
            bucket.id === action.payload.id ? action.payload : bucket,
          ),
        };

      case "deleteBucket":
        return {
          ...state,
          bucketList: state.bucketList.filter(
            (bucket) => bucket.id !== action.payload.id,
          ),
        };

      case "setBucketFilter":
        return { ...state, filterBucket: action.payload };

      case "setMapFilter":
        return { ...state, filterMapStatus: action.payload };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(tripReducer, tripInitialState);
  const {
    trips,
    searchQuery,
    sortQuery,
    filterQuery,
    filterbyTags,
    currentTab,
    isModalOpen,
    editing,
    bucketList,
    filterBucket,
    filterMapStatus,
  } = state;

  trips.forEach((trip) => {
    const days = getTripDuration(trip.startDate, trip.endDate);
    trip.days = days;
  });

  return (
    <TripContext.Provider
      value={{
        trips,
        dispatch,
        searchQuery,
        sortQuery,
        filterQuery,
        filterbyTags,
        currentTab,
        isModalOpen,
        editing,
        bucketList,
        filterBucket,
        filterMapStatus,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

function useTripContext() {
  const context = useContext(TripContext);
  return context;
}

export { TripProvider, useTripContext };
