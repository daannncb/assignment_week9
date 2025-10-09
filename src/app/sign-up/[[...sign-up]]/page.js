import { SignUp, SignUpButton } from "@clerk/nextjs";
import "./signup.css";

export default async function SignUpPage() {
  async function delay(timeout) {
    return new Promise((resolve) => {
      setTimeout(resolve, timeout);
    });
  }
  //! make it slow:
  await delay(5000);
  return (
    <div className="signupContainer">
      <h1>Sign Up to my app</h1>
      <SignUp />
    </div>
  );
}
