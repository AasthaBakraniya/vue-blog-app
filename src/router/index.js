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
import MyBlogs from "../components/MyBlogs.vue";
import EditPost from "../components/EditPost.vue";
import DeletePost from "../components/DeletePost.vue";
import PostShow from "../components/PostShow.vue";

const routes = [
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/about",
    name: "About",
    component: About
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact
  },
  {
    path: "/forgot-password",
    component: ForgotPassword
  },
  {
    path: "/reset-password",
    component: ResetPassword
  },
  {
    path: "/update-password",
    component: UpdatePassword
  },
  {
    path: "/dashboard",
    component: Dashboard
  },
  {
    path: "/sidebar",
    component: Sidebar
  },
  {
    path: "/create-post",
    component: CreatePost
  },
  {
    path: "/my-blogs",
    component: MyBlogs
  },
  {
    path: "/post-show",
    component: PostShow
  },
  {
    path: "/edit-post",
    component: EditPost
  },
  {
    path: "/delete-post",
    component: DeletePost
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
