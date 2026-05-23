const employees = [
  {
    id: 1,
    firstname: "Rahul",
    email: "rahul@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Login Page",
        taskDescription:
          "Create responsive login page using React and Tailwind CSS.",
        taskDate: "2026-05-20",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile navbar overlapping issue.",
        taskDate: "2026-05-18",
        category: "Bug Fix",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend APIs.",
        taskDate: "2026-05-22",
        category: "Backend",
      },
    ],
  },

  {
    id: 2,
    firstname: "Ankit",
    email: "ankit@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard UI",
        taskDescription: "Design employee dashboard using Tailwind.",
        taskDate: "2026-05-20",
        category: "UI Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Setup Routing",
        taskDescription: "Implement React Router in project.",
        taskDate: "2026-05-17",
        category: "React",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Website",
        taskDescription: "Deploy app on Vercel platform.",
        taskDate: "2026-05-15",
        category: "Deployment",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode Feature",
        taskDescription: "Add dark mode toggle functionality.",
        taskDate: "2026-05-25",
        category: "Feature",
      },
    ],
  },

  {
    id: 3,
    firstname: "Priya",
    email: "priya@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Schema",
        taskDescription: "Design MongoDB schema for users.",
        taskDate: "2026-05-21",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Authentication System",
        taskDescription: "Implement JWT authentication.",
        taskDate: "2026-05-16",
        category: "Security",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Profile Page",
        taskDescription: "Create editable user profile page.",
        taskDate: "2026-05-24",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment Gateway",
        taskDescription: "Integrate Razorpay payment system.",
        taskDate: "2026-05-14",
        category: "Payment",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Notifications",
        taskDescription: "Add real-time notifications.",
        taskDate: "2026-05-27",
        category: "Feature",
      },
    ],
  },

  {
    id: 4,
    firstname: "Sneha",
    email: "sneha@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Landing Page",
        taskDescription: "Design modern landing page UI.",
        taskDate: "2026-05-20",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Footer Component",
        taskDescription: "Create reusable footer component.",
        taskDate: "2026-05-18",
        category: "React",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Search Functionality",
        taskDescription: "Implement search feature in dashboard.",
        taskDate: "2026-05-23",
        category: "Feature",
      },
    ],
  },

  {
    id: 5,
    firstname: "Rohit",
    email: "rohit@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Optimize Website",
        taskDescription: "Improve website loading speed.",
        taskDate: "2026-05-20",
        category: "Performance",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug Testing",
        taskDescription: "Test application for UI bugs.",
        taskDate: "2026-05-17",
        category: "Testing",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Setup",
        taskDescription: "Configure Node.js production server.",
        taskDate: "2026-05-13",
        category: "Backend",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Chat Feature",
        taskDescription: "Build real-time chat system.",
        taskDate: "2026-05-26",
        category: "Socket.io",
      },
    ],
  },
];

const admin = [
  {
    id: 101,
    email: "admin@me.com",
    password: "123",
  },
];



export const setLocalStorage = () => {
    if (!localStorage.getItem('employees')) {
        localStorage.setItem('employees', JSON.stringify(employees))
    }
    if (!localStorage.getItem('admin')) {
        localStorage.setItem('admin', JSON.stringify(admin))
    }
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    return { employees, admin }
}
