import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import AppLayout from "../layout/AppLayout";
import AboutLayout from "../layout/AboutLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import Contact from "../layout/ContactLayout";
import GameDetails from "../components/GameDetails";
import ErrorPage from "../layout/ErrorPage";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <HomeLayout></HomeLayout>, 
        },
        {
            path: "/app",
            element: <AppLayout></AppLayout>
        },
        {
            path: "/about",
            element: <AboutLayout></AboutLayout>
        },
        {
            path: "/contact",
            element: <Contact></Contact>
        },
        {
            path: "/profile",
            element: <Profile></Profile>
        },
        {
            path: "/login",
            element: <Login></Login>
        },
        {
            path: "/register",
            element: <Register></Register>
        },
        {
            path: "/details/:id", 
            element: <GameDetails />,
        },
        {
            path: "/*",
            element: <ErrorPage></ErrorPage>
        }
    ]
);

export default router;