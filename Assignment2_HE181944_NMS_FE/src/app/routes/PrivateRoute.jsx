import Login from "../guards/Login";
import Dashboard from "../../features/admin/components/Dashboard"
import Users from "../../features/admin/components/Users";
import Settings from "../../features/admin/components/Settings";
import Category from "../../features/admin/components/Category";
import News from "../../features/admin/components/News";
import Layout from "../layout/Layout"

export const privateRoutes = [
    {
        path: "/login",
        element: <Login />
    },
    {
        path: '/',
        children: [
            { index: true, element: <Dashboard /> },
            { path: "dashboard", element: <Dashboard /> },
            { path: "users", element: <Users /> },
            { path: "settings", element: <Settings /> },
            { path: "category", element: <Category /> },
            { path: "news", element: <News /> },
        ]
    }

]
