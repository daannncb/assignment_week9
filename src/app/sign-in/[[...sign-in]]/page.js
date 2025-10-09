import "@/app/globals.css";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex-col justify-self-center">
      <div className="justify-self-center pb-20">
        <h1 className="largeHeader">Sign In</h1>
      </div>
      <SignIn />
    </div>
  );
}
