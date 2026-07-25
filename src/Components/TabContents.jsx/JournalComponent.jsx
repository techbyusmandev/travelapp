import { Edit, Notebook, PlusIcon, X } from "lucide-react";
import { useTripContext } from "../../Context/TripsContext";
import JournalForm from "../../Forms/JournalForm";
import { useTripId } from "../../Hooks/useTripId";
import ComponentError from "../ComponentError";
import Modal from "../Modal";

const journalMoods = [
  { name: "Excited", emoji: "🤩" },
  { name: "Happy", emoji: "😊" },
  { name: "Relaxed", emoji: "😌" },
  { name: "Adventurous", emoji: "🏕️" },
  { name: "Inspired", emoji: "✨" },
  { name: "Grateful", emoji: "🙏" },
  { name: "Peaceful", emoji: "🌅" },
  { name: "Romantic", emoji: "❤️" },
  { name: "Energetic", emoji: "⚡" },
  { name: "Curious", emoji: "🧐" },
  { name: "Amazed", emoji: "🤯" },
  { name: "Nostalgic", emoji: "📸" },
  { name: "Tired", emoji: "🥱" },
  { name: "Stressful", emoji: "😓" },
  { name: "Disappointed", emoji: "😞" },
  { name: "Homesick", emoji: "🏠" },
  { name: "Reflective", emoji: "🤔" },
  { name: "Memorable", emoji: "🌍" },
];

export default function JournalComponent() {
  const trip = useTripId();
  const { isModalOpen, dispatch, currentTab } = useTripContext();
  console.log(trip.journals);
  return (
    <>
      {(!trip.journals || !trip.journals.length) && (
        <ComponentError
          buttontext="addJournal"
          text="No Journal added yet. Add food items to keep your trip organized"
          title="Journal"
          icon={<Notebook />}
          onClick={() =>
            dispatch({
              type: "setModal",
              payload: { isTrue: true, isEditing: null },
            })
          }
        />
      )}
      {isModalOpen && currentTab === "Journal" && (
        <Modal>
          <JournalForm />
        </Modal>
      )}
      {trip.journals?.length > 0 && (
        <div className="flex flex-col gap-2">
          {trip.journals.map((journal) => (
            <div className="grid grid-cols-[1.5fr_0.5fr_4fr_1fr_2fr_0.2fr] gap-2 place-items-center p-4 border border-gray-200 rounded-lg">
              <div className="bg-background p-4 rounded-xl text-heading font-medium text-[1.2rem]">
                {new Date(journal.date).toDateString()}
              </div>
              <div className="text-2xl flex justify-self-start">
                {journalMoods.map((j) =>
                  j.name === journal.mood ? `${j.emoji}` : "",
                )}
              </div>
              <div>
                <div className="font-medium text-[1.2rem]">{journal.title}</div>
                <div className="text-[0.8rem] text-secondary text-left flex">
                  {journal.description}
                </div>
              </div>
              <div className="text-[0.8rem] text-secondary">
                {journal.location}
              </div>
              <img
                className="rounded-lg w-full object-cover max-w-30"
                src={journal.photo}
              />
              <div className="flex gap-2">
                <Edit
                  onClick={() =>
                    dispatch({
                      type: "setModal",
                      payload: { isTrue: true, isEditing: journal },
                    })
                  }
                  className="text-primary"
                />
                <X
                  className="text-primary"
                  onClick={() =>
                    dispatch({
                      type: "deleteJournal",
                      payload: { id: trip.id, journalId: journal?.id },
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
      {trip.journals?.length > 0 && (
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
    </>
  );
}
