
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddTask() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    priority: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Task title is required.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.date) {
      newErrors.date = "Due date is required.";
    } else if (
      new Date(formData.date + "T00:00:00") <
      new Date(new Date().toDateString())
    ) {
      newErrors.date = "Due date cannot be in the past.";
    }

    if (!formData.priority) {
      newErrors.priority = "Please select a priority.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const savedTasks = JSON.parse(
      localStorage.getItem("dayflowTasks") || "[]"
    );

    const newTask = {
      id: Date.now(),
      ...formData,
      status: "Pending",
    };

    localStorage.setItem(
      "dayflowTasks",
      JSON.stringify([...savedTasks, newTask])
    );

    alert("Your task has been added successfully!");
    navigate("/tasks");
  };

  return (
    <div className="add-task-page">
      <div className="page-heading">
        <div>
          <p className="section-subtitle">MAKE IT HAPPEN</p>
          <h1>Add New Task</h1>
          <p>Plan your next activity and stay organized.</p>
        </div>

        <Link to="/tasks" className="back-button">
          ← Back to My Tasks
        </Link>
      </div>

      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter your task title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && (
            <span className="error-message">{errors.title}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your task..."
            rows="4"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>
              <option value="University">University</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Study">Study</option>
            </select>
            {errors.category && (
              <span className="error-message">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date">Due Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && (
              <span className="error-message">{errors.date}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="">Select priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          {errors.priority && (
            <span className="error-message">{errors.priority}</span>
          )}
        </div>

        <div className="form-actions">
          <Link to="/tasks" className="cancel-button">
            Cancel
          </Link>

          <button type="submit" className="submit-button">
            Save Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTask;
