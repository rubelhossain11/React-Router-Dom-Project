import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Comments from "./components/Comments/Comments.jsx";
import Home from "./components/Home/Home.jsx";
import PostDetails from "./components/PostDetalis/PostDetails.jsx";
import Posts from "./components/Posts/Posts.jsx";
import Root from "./components/Root/Root.jsx";
import UserDetails from "./components/UserDetails/UserDetails.jsx";
import Users from "./components/Users/Users.jsx";
import "./index.css";

const postsPromise = fetch("https://jsonplaceholder.typicode.com/posts").then(
  (res) => res.json(),
);

const commentsPromise = fetch(
  "https://jsonplaceholder.typicode.com/comments",
).then((res) => res.json());
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "posts",
        element: (
          <Suspense fallback={<span>Loading........</span>}>
            <Posts postsPromise={postsPromise}></Posts>
          </Suspense>
        ),
      },
      {
        path: "/comments",
        element: (
          <Suspense fallback={<spa>Loading.......</spa>}>
            <Comments commentsPromise={commentsPromise}></Comments>
          </Suspense>
        ),
      },

      {
        path: "users/:userId",
        loader: ({ params }) => {
          return fetch(
            `https://jsonplaceholder.typicode.com/users/${params.userId}`,
          );
        },
        Component: UserDetails,
      },
      {
        path: "posts/:postId",
        loader: ({ params }) => {
          return fetch(
            `https://jsonplaceholder.typicode.com/posts/${params.postId}`,
          );
        },
        Component: PostDetails,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
