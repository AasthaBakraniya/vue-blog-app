export function authCheck() {
  return !!localStorage.getItem("token");
}

export function authUser() {
  return JSON.parse(localStorage.getItem("user"));
}

export function authLogout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
