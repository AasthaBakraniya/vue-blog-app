import { createRouter, createWebHistory } from "vue-router";
import Signup from "../components/Signup.vue";
import Login from "../components/Login.vue";
import Home from "../components/Home.vue";
import About from "../components/About.vue";
import Contact from "../components/Contact.vue";
import ForgotPassword from "../components/ForgotPassword.vue";
import ResetPassword from "../components/ResetPassword.vue";
import UpdatePassword from "../components/UpdatePassword.vue";
import Dashboard from "../components/Dashboard.vue";
import Sidebar from "../components/Sidebar.vue";
import CreatePost from "../components/CreatePost.vue";
import MyPosts from "../components/MyPosts.vue";
import EditPost from "../components/EditPost.vue";
import DeletePost from "../components/DeletePost.vue";
import PostShow from "../components/PostShow.vue";

const routes = [
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
    meta: { title: "Signup" },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { title: "Login" },
  },
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { title: "Home" },
  },
  {
    path: "/about",
    name: "About",
    component: About,
    meta: { title: "About" },
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
    meta: { title: "Contact" },
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPassword,
    meta: { title: "Forgot Password" },
  },
  {
    path: "/reset-password",
    name: "ResetPassword",
    component: ResetPassword,
    meta: { title: "Reset Password" },
  },
  {
    path: "/update-password",
    name: "UpdatePassword",
    component: UpdatePassword,
    meta: { title: "Update Password" },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: { title: "Dashboard" },
  },
  {
    path: "/sidebar",
    name: "Sidebar",
    component: Sidebar,
    meta: { title: "Sidebar" },
  },
  {
    path: "/create-post",
    name: "CreatePost",
    component: CreatePost,
    meta: { title: "Create Post" },
  },
  {
    path: "/myPosts",
    name: "MyPosts",
    component: MyPosts,
    meta: { title: "My Posts" },
  },
  {
    path: "/post/:id",
    name: "PostShow",
    component: PostShow,
    meta: { title: "Post" },
  },
  {
    path: "/edit-post/:id",
    name: "EditPost",
    component: EditPost,
    meta: { title: "Edit Post" },
  },
  {
    path: "/delete-post/:id",
    name: "DeletePost",
    component: DeletePost,
    meta: { title: "Delete Post" },
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.afterEach((to) => {
  document.title = to.meta.title || "workable";
});

export default router;