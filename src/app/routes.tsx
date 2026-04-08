import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomeScreen } from "./components/screens/HomeScreen";
import { ResultsScreen } from "./components/screens/ResultsScreen";
import { DetailScreen } from "./components/screens/DetailScreen";
import { InsightsScreen } from "./components/screens/InsightsScreen";
import { ComparisonScreen } from "./components/screens/ComparisonScreen";
import { FavoritesScreen } from "./components/screens/FavoritesScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { SearchScreen } from "./components/screens/SearchScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomeScreen },
      { path: "search", Component: SearchScreen },
      { path: "results/:district", Component: ResultsScreen },
      { path: "detail/:mahalle", Component: DetailScreen },
      { path: "insights/:mahalle", Component: InsightsScreen },
      { path: "comparison", Component: ComparisonScreen },
      { path: "favorites", Component: FavoritesScreen },
      { path: "profile", Component: ProfileScreen },
    ],
  },
]);
