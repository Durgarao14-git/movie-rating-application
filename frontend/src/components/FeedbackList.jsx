import { deleteFeedback } from "../services/api";

function FeedbackList({ data, onEdit, refresh }) {
  const handleDelete = async (id) => {
    if (confirm("Delete this feedback?")) {
      await deleteFeedback(id);
      refresh();
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Feedback List</h2>

      {data.map((f) => (
        <div key={f._id} className="border p-4 rounded mb-3">
          <h4 className="font-semibold">{f.name} ⭐{f.rating}</h4>
          <p className="text-gray-600">{f.message}</p>

          <div className="flex gap-3 mt-2">
            <button
              onClick={() => onEdit(f)}
              className="text-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(f._id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
