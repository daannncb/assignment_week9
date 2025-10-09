import { SignUp, SignUpButton } from "@clerk/nextjs";
import "@/app/styles/signup.css";

export default async function SignUpPage() {
  return (
    <div className="flex-col justify-self-center">
      <div className="justify-self-center pb-20">
        <h1 className="largeHeader">Sign Up</h1>
      </div>
      <SignUp />
    </div>
  );
}
