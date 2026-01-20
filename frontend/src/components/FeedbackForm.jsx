import { useState, useEffect } from "react";
import { submitFeedback, updateFeedback } from "../services/api";

function FeedbackForm({ selected, clearSelection, refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: "",
    message: ""
  });

  useEffect(() => {
    if (selected) {
      setForm(selected);
    }
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selected) {
      await updateFeedback(selected._id, form);
    } else {
      await submitFeedback(form);
    }

    setForm({ name: "", email: "", rating: "", message: "" });
    clearSelection();
    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">
        {selected ? "Edit Feedback" : "Submit Feedback"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["name", "email", "rating"].map((field) => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field}
            className="w-full border p-2 rounded"
            required
          />
        ))}

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          className="w-full border p-2 rounded"
          required
        />

        <button className="w-full bg-indigo-600 text-white py-2 rounded">
          {selected ? "Update Feedback" : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;
