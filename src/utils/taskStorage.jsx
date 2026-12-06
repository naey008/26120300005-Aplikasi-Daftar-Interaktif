
const STORAGE_KEY = "dayflowTasks";

const initialTasks = [
  {
    id: 1,
    title: "Complete project documentation",
    category: "University",
    date: "2026-12-07",
    priority: "High",
    status: "In Progress",
    description:
      "Complete the project documentation and review all required sections before submission.",
  },
  {
    id: 2,
    title: "Review weekly assignments",
    category: "Study",
    date: "2026-12-08",
    priority: "Medium",
    status: "Pending",
    description:
      "Review weekly learning materials and complete all outstanding assignments.",
  },
  {
    id: 3,
    title: "Organize personal schedule",
    category: "Personal",
    date: "2026-12-09",
    priority: "Low",
    status: "Completed",
    description:
      "Organize daily activities and prepare a more structured personal schedule.",
  },
  {
    id: 4,
    title: "Prepare presentation slides",
    category: "University",
    date: "2026-12-10",
    priority: "High",
    status: "In Progress",
    description:
      "Prepare presentation slides and organize the main points for the upcoming presentation.",
  },
];

export function getTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks === null) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(initialTasks)
      );

      return initialTasks;
    }

    const parsedTasks = JSON.parse(savedTasks);

    return Array.isArray(parsedTasks) ? parsedTasks : initialTasks;
  } catch (error) {
    console.error("Failed to read tasks:", error);
    return initialTasks;
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function addTask(newTask) {
  const currentTasks = getTasks();
  const updatedTasks = [...currentTasks, newTask];

  saveTasks(updatedTasks);

  return updatedTasks;
}


export function updateTask(taskId, updatedData) {
  const currentTasks = getTasks();

  const updatedTasks = currentTasks.map((task) =>
    String(task.id) === String(taskId)
      ? { ...task, ...updatedData }
      : task
  );

  saveTasks(updatedTasks);

  return updatedTasks;
}


export function deleteTask(taskId) {
  const currentTasks = getTasks();

  const updatedTasks = currentTasks.filter(
    (task) => String(task.id) !== String(taskId)
  );

  saveTasks(updatedTasks);

  return updatedTasks;
}
