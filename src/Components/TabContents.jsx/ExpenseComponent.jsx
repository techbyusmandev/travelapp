import { DollarSign, Pencil, PlusIcon, X } from "lucide-react";
import { useTripContext } from "../../Context/TripsContext";
import ExpenseForm from "../../Forms/ExpenseForm";
import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import Heading from "../Heading";
import Modal from "../Modal";

export default function ExpenseComponent() {
  const trip = useTripId();
  const { isModalOpen, currentTab, dispatch } = useTripContext();
  console.log(trip.expenses);
  const emojis = ["🍽️", "🚗", "🎟️", "🏨"];

  return (
    <>
      <Heading text="Manage Your Expenses" />
      {(!trip.expenses || !trip.expenses.length) && (
        <div className="mt-4">
          <ComponentError
            buttontext="addExpenses"
            text="No Expenses added yet. Add food items to keep your trip organized"
            title="Expenses"
            icon={<DollarSign />}
            onClick={() =>
              dispatch({
                type: "setModal",
                payload: { isTrue: true, isEditing: null },
              })
            }
          />
        </div>
      )}
      <div>
        {trip.expenses?.length > 0 &&
          trip.expenses.map((expense) => {
            return (
              <div className="p-8 rounded-lg border border-gray-200 mt-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-[1.2rem] font-medium">
                    <span>
                      {(expense.expenseType === "Hotel" && emojis[3]) ||
                        (expense.expenseType === "Food" && emojis[0]) ||
                        (expense.expenseType === "Transport" && emojis[1]) ||
                        (expense.expenseType === "Tickets" && emojis[2])}
                    </span>
                    {expense.expenseType}
                  </div>
                  <div className="font-normal">{expense.startDate}</div>
                  <div>
                    $ <p className="font-medium inline">{expense.amount}</p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Pencil
                      onClick={() =>
                        dispatch({
                          type: "setModal",
                          payload: {
                            isTrue: true,
                            isEditing: expense,
                            expense,
                          },
                        })
                      }
                      className="text-primary"
                    />
                    <X
                      onClick={() =>
                        dispatch({
                          type: "deleteExpense",
                          payload: { id: trip.id, expense: expense },
                        })
                      }
                      className="text-primary"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        {trip.expenses?.length > 0 && (
          <div
            onClick={() =>
              dispatch({
                type: "setModal",
                payload: { isTrue: true, editing: null },
              })
            }
            className="bg-background  cursor-pointer flex justify-center p-4 rounded-lg border border-gray-200"
          >
            <div className="flex justify-center">
              <PlusIcon className="text-primary" />
              <p>Add more Place</p>
            </div>
          </div>
        )}
      </div>
      {isModalOpen && currentTab === "Expenses" && (
        <Modal>
          <ExpenseForm />
        </Modal>
      )}
    </>
  );
}
