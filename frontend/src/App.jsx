import { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { getFeedback } from "./services/api";

function App() {
  const [feedback, setFeedback] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadFeedback = async () => {
    const res = await getFeedback();
    setFeedback(res.data);
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl text-center font-bold mb-6">
        Feedback / Survey System
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        <FeedbackForm
          selected={selected}
          clearSelection={() => setSelected(null)}
          refresh={loadFeedback}
        />

        <FeedbackList
          data={feedback}
          onEdit={setSelected}
          refresh={loadFeedback}
        />
      </div>
    </div>
  );
}

export default App;
