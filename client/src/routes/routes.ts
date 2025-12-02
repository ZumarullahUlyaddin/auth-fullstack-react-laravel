import { lazy } from "react";

export const routes = [
    {
        title: "Sign Up",
        path: "/",
        element: lazy(() => import("../pages/signup"))
    }
]