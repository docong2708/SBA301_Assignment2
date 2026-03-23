import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

import Login from "../guards/Login";
import ProtectedRoute from "../routes/ProtectedRoute"; // <-- Import người gác cổng
import Dashboard from "../../features/admin/components/Dashboard";
import Users from "../../features/admin/components/Users";
import Settings from "../../features/admin/components/Settings";
import Category from "../../features/admin/components/Category";
import News from "../../features/admin/components/News";

const routeConfig = [
    {
        path: "/login",
        element: <Login />
    },
    {
        path: '/',
        element: <ProtectedRoute allowedRoles={['Admin', 'Staff']} />, 
        children: [
            { index: true, element: <Dashboard /> },
            { path: "dashboard", element: <Dashboard /> },

            {
                element: <ProtectedRoute allowedRoles={['Admin']} />,
                children: [
                    { path: "users", element: <Users /> }
                ]
            },

            {
                element: <ProtectedRoute allowedRoles={['Staff']} />,
                children: [
                    { path: "category", element: <Category /> },
                    { path: "news", element: <News /> },
                ]
            },

            { path: "settings", element: <Settings /> }
        ]
    }
];

const routes = createBrowserRouter(routeConfig);

export default routes;