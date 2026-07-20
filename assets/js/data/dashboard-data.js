export const dashboardData = {
  user: {
    name: "Alex Johnson",
    role: "Student",
    avatarInitials: "AJ"
  },
  overallProgress: {
    percentage: 68,
    completedCourses: 4,
    totalCourses: 6,
    hoursLearned: 42,
    streakDays: 7
  },
  courses: [
    {
      id: "web-dev",
      title: "Web Development Fundamentals",
      instructor: "Dr. Sarah Smith",
      progress: 75,
      status: "In Progress",
      lessonsCompleted: 18,
      totalLessons: 24
    },
    {
      id: "data-structures",
      title: "Data Structures & Algorithms",
      instructor: "Prof. James Lee",
      progress: 45,
      status: "In Progress",
      lessonsCompleted: 9,
      totalLessons: 20
    },
    {
      id: "ui-design",
      title: "UI/UX Design Principles",
      instructor: "Maya Chen",
      progress: 92,
      status: "Almost Done",
      lessonsCompleted: 22,
      totalLessons: 24
    }
  ],
  assignments: [
    {
      id: "js-quiz",
      title: "JavaScript Fundamentals Quiz",
      course: "Web Development Fundamentals",
      dueDate: "Jul 22, 2026",
      priority: "high"
    },
    {
      id: "binary-trees",
      title: "Binary Trees Lab",
      course: "Data Structures & Algorithms",
      dueDate: "Jul 25, 2026",
      priority: "medium"
    },
    {
      id: "wireframe",
      title: "Wireframe Submission",
      course: "UI/UX Design Principles",
      dueDate: "Jul 28, 2026",
      priority: "low"
    }
  ],
  notifications: [
    {
      id: "notif-1",
      title: "New course material available",
      message: "Week 5 slides for Web Development have been uploaded.",
      time: "2 hours ago",
      type: "info"
    },
    {
      id: "notif-2",
      title: "Assignment graded",
      message: "Your CSS Layout project received a score of 88%.",
      time: "Yesterday",
      type: "success"
    },
    {
      id: "notif-3",
      title: "Deadline reminder",
      message: "JavaScript Fundamentals Quiz is due in 2 days.",
      time: "2 days ago",
      type: "warning"
    }
  ]
};
