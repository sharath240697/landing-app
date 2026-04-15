import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./styles.css";
import Home from "./pages/Home";
import About from "./pages/About";
import BlogPage from "./pages/BlogPage";
import HomeSchool from "./pages/HomeSchool";
import Library from "./pages/learn/Library";
import SoftwareSystems from "./pages/SoftwareSystems";
import ExperiencesPage from "./pages/ExperiencesPage";
import GenericLearning from "./pages/learn/GenericLearning";
import PDSupport from "./pages/PDSupport";
import TeamMembers from "./pages/TeamMembers";
import Yoga from "./pages/learn/yoga/Yoga";
import ClassicalIndianArts from "./pages/learn/ClassicalIndianArts";
import HathaYoga from "./pages/learn/yoga/HathaYoga";
import NadaYoga from "./pages/learn/yoga/NadaYoga";
import BhakthiYoga from "./pages/learn/yoga/BhakthiYoga";
import LifeActivities from "./pages/learn/LifeActivities";

const router = createBrowserRouter([
  {'path': '/', element: <Home />},
  {'path': '/home', element: <Home />},
  {'path': '/blog/team-members', element: <TeamMembers />},
  {'path': '/blog/sharath', element: <About />},
  {'path': '/blog', element: <BlogPage />},
  {'path': '/homeschool', element: <HomeSchool />},
  {'path': '/learn', element: <GenericLearning />},
  {'path': '/activities', element: <LifeActivities />},
  {'path': '/learn/pd-support', element: <PDSupport />},
  {'path': '/learn/library', element: <Library />},
  {'path': '/learn/yoga', element: <Yoga />},
  {'path': '/learn/yoga/hatha-yoga', element: <HathaYoga />},
  {'path': '/learn/yoga/nada-yoga', element: <NadaYoga />},
  {'path': '/learn/yoga/bhakthi-yoga', element: <BhakthiYoga />},
  {'path': '/learn/cultural-arts', element: <ClassicalIndianArts />},
  {'path': '/softwaresystems', element: <SoftwareSystems />},  
  {'path': '/blog/our-experiences', element: <ExperiencesPage />},
  {'path': '/blog/way-of-life', element: <ExperiencesPage />},
  {'path': '/initiatives', element: <Home />}  
])

export default function App() {
  return (<RouterProvider router={router}/>
  );
}
