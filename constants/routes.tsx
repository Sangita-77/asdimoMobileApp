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
    PUZZLE_1: "/Games/Cognative/Puzzle/puzzlegame11",
    PUZZLE_2: "/Games/Cognative/Puzzle/puzzlegame12",
    PUZZLE_3: "/Games/Cognative/Puzzle/puzzlegame13",
    PUZZLE_4: "/Games/Cognative/Puzzle/puzzlegame14",
    PUZZLE_5: "/Games/Cognative/Puzzle/puzzlegame15",
    PUZZLE_6: "/Games/Cognative/Puzzle/puzzlegame16",
    PUZZLE_7: "/Games/Cognative/Puzzle/puzzlegame17",
  },

  CONCEPTDEVELOPMENT:{
    CONGNATIVE: "/Games/Cognative/ConceptDevelopement/FullandEmpty",
  },

  ATTENTION:{
    SEQUENCING_1: "/Games/Attention/Sequencing/ArrangeThePattern1",
    SEQUENCING_2: "/Games/Attention/Sequencing/ArrangeThePattern2",
    SEQUENCING_3: "/Games/Attention/Sequencing/ArrangeThePattern3",
    SEQUENCING_4: "/Games/Attention/Sequencing/ArrangeThePattern4",
    SEQUENCING_5: "/Games/Attention/Sequencing/ArrangeThePattern5",
  },

  SHAPESORTING: {
    SHAPESORTING_1: "/Games/ShapeSorting/shapesorting11",
    SHAPESORTING_2: "/Games/ShapeSorting/shapesorting12",
  },

} as const;
