import { Calendar, DollarSign } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Heading from "../Components/Heading";
import SetFormErrors from "../Components/SetFormErrors";
import { useTripContext } from "../Context/TripsContext";
import { useTripId } from "../Hooks/useTripId";
import toast from "react-hot-toast";

export default function ExpenseForm() {
  const { editing, dispatch } = useTripContext();
  console.log(editing);
  const trip = useTripId();
  const isEditing = Boolean(editing);
  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitting, errors, isSubmitSuccessful },
  } = useForm({
    defaultValues: {
      expenseAmount: isEditing ? editing.amount : "",
      expenseType: isEditing ? editing.expenseType : "",
      startDate: isEditing ? editing.startDate : "",
    },
  });
  useEffect(() => {
    if (isSubmitSuccessful) {
      toast.success(
        `Expense${isEditing ? "Edited Successfully" : "created Successfully"}`,
      );
      reset();
      dispatch({
        type: "setModal",
        payload: { isTrue: false, isEditing: null },
      });
    }
  }, [dispatch, isSubmitSuccessful, isEditing, reset]);

  return (
    <div className="bg-white p-4 rounded-lg">
      <form
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          const expense = {
            id: isEditing ? editing.id : crypto.randomUUID(),
            amount: data.expenseAmount,
            expenseType: data.expenseType,
            startDate: data.startDate,
          };
          if (isEditing) {
            dispatch({
              type: "editExpense",
              payload: { id: trip.id, expense },
            });
          } else {
            dispatch({
              type: "addExpense",
              payload: { id: trip.id, expense },
            });
          }
        })}
        className="p-2"
      >
        <Heading text="Add Your Expense" />
        <div className=" flex flex-col gap-4 mt-4">
          <label className="font-medium text-[1.2rem] text-secondary font-secondary">
            Amount <span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <input
              {...register("expenseAmount", {
                required: "expense is required",
              })}
              type="number"
              className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
              placeholder="Amount"
              disabled={isSubmitting}
            />
            {errors.exenseAmount && (
              <SetFormErrors error={errors.expenseAmount.message} />
            )}
            <DollarSign className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
          </div>
          <label className="font-medium text-[1.2rem] text-secondary font-secondary">
            Expense Type <span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <select
              className="border w-full p-4 focus:outline-none border-gray-200 focus:border-gray-400"
              {...register("expenseType", {
                required: "Expense Type required",
              })}
            >
              <option value="">Select Expense Type</option>
              <option value="Hotel">🏨 Hotel</option>
              <option value="Food">🍽️ Food</option>
              <option value="Transport">🚗 Transport</option>
              <option value="Tickets">🎫 Ticket</option>
            </select>
          </div>
          <label className="font-medium text-[1.2rem] text-secondary font-secondary">
            Date <span className="text-red-500">*</span>
          </label>
          <div className="relative w-full">
            <input
              {...register("startDate", {
                required: "Start Date is required",
              })}
              type="date"
              className="border-gray-200 border font-medium focus:border-gray-400 focus:outline-none rounded-md pt-4 pb-4 pl-13 w-full disabled:bg-gray-300 "
              placeholder="e.g Rome"
              disabled={isSubmitting}
            />
            {errors.startDate && (
              <SetFormErrors error={errors.startDate.message} />
            )}
            <Calendar className="text-primary absolute left-[5%]  top-[25%] bottom-2" />
          </div>
          <div className="flex justify-end">
            <div className="flex gap-2">
              <button
                onClick={() =>
                  dispatch({
                    type: "setModal",
                    payload: { isTrue: false, isEditing: null },
                  })
                }
                disabled={isSubmitting}
                className="bg-background pl-4 pr-4 pt-2 pb-2 shadow-primary-s font-medium rounded-primary-radius"
              >
                Cancel
              </button>
              <button className="bg-primary p-4 shadow-primary-s text-white font-medium rounded-primary-radius">
                {isSubmitting
                  ? `${isEditing ? "Editing an Expense" : "Creating an Expense"}`
                  : `${isEditing ? "Edit an Expense" : "Create an Expense"}`}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
