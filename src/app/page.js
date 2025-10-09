// import Image from "next/image";
// <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={180}
//           height={38}
//           priority
//         />

import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import "./styles/homepageStyling.css";
import "./globals.css";

export default async function Home() {
  const { isAuthenticated } = await auth();
  //!put this into components?
  if (!isAuthenticated) {
    return (
      // <div className={homeStyling.homePageButtonsContainer}>
      // was trying to remember where i'd seen the above; can just import the two and it's fine
      <div className="homePageButtonsContainer">
        <Link href="./sign-up" className="homePageButtons">
          <div className="authButtons">
            <h1 type="link" className="largeHeader">
              New here?
            </h1>
            <p className="smallHeader">Sign up!</p>
          </div>
        </Link>
        <Link href="./sign-in" className="homePageButtons">
          <div className="authButtons">
            <h1 className="largeHeader">Already part of the fun?</h1>
            <p className="smallHeader">Sign in!</p>
          </div>
        </Link>
      </div>
    );
  }
  const user = await currentUser();
  return (
    <div>
      <h1 className="largeHeader">Welcome, {user.firstName}!</h1>
    </div>
  );
}

//! import redix buttons for two things: "I'm New" and "Sign In" -> pages link to signin & signup
