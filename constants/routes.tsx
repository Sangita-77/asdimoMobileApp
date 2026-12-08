export const ROUTES = {

  LANDING: {
    LOADING: "/",
  },

  AUTH: {
    LOGIN: "/ParentsDashboard/ParentsLogin",
    CHILDFORM: "/ParentsDashboard/ChildForm",
    DOCTORSLIST: "/ParentsDashboard/DoctorsList",
    BOOKDOCTOR: "/ParentsDashboard/BookDoctor",
    NEWAPPOINTMENT: "/ParentsDashboard/Appointment",
    BOOKINGHISTORY: "/ParentsDashboard/BookingHistory",
    BOOKINGDETAILS: "/ParentsDashboard/BookingDetails",
    UPCOMINGBOOKING: "/ParentsDashboard/UpcomingBooking",
    PASTBOOKING: "/ParentsDashboard/PastBooking",
    REVIEWAPPOINTMENTS: "/ParentsDashboard/ReviewAppointments",
  },

  APP: {
    HOME: "/MainScreens/home",
    LANDING: "/MainScreens/Play",
    SETTINGS: "/MainScreens/settings",
    CATEGORY: "/MainScreens/CategoryScreen",
  },

  PUZZLE: {
    PUZZLE_1: "/Games/PuzzleGame/puzzlegame11",
    PUZZLE_2: "/Games/PuzzleGame/puzzlegame12",
    PUZZLE_3: "/Games/PuzzleGame/puzzlegame13",
    PUZZLE_4: "/Games/PuzzleGame/puzzlegame14",
    PUZZLE_5: "/Games/PuzzleGame/puzzlegame15",
    PUZZLE_6: "/Games/PuzzleGame/puzzlegame16",
    PUZZLE_7: "/Games/PuzzleGame/puzzlegame17",
  },

  CONCEPTDEVELOPMENT:{
    CONGNATIVE: "/Games/Cognative/ConceptDevelopement/FullandEmpty",
  },



  SHAPESORTING: {
    SHAPESORTING_1: "/Games/ShapeSorting/shapesorting11",
    SHAPESORTING_2: "/Games/ShapeSorting/shapesorting12",
  },

} as const;
