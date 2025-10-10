//! this page to throw a 404
export default function UserNotFound() {
  throw Error("404: Page not found. Did you mean to find a specific user?");
}
