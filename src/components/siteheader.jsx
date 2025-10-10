import "../app/styles/siteheader.css";
import { Knewave } from "next/font/google";
import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import ThemeSwitch from "./themeswitch";

const knewave = Knewave({
  weight: "400",
  variable: "--font-knewave",
  subsets: ["latin"],
});

export default async function SiteHeader({ user_id }) {
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) {
    return (
      <div>
        <div className="siteHeaderContainer">
          <h1 className="siteHeaderTitle">Sharpish Kilo</h1>
          <div className="navBarOptions"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="siteHeaderContainer">
        <h1 className="siteHeaderTitle">Sharpish Kilo</h1>
        <div className="navBarOptions">
          <ThemeSwitch />
          <Link href={`/users/${user_id}`}>
            <p>Your Profile</p>
          </Link>
          <SignOutButton></SignOutButton>
        </div>
      </div>
      <div className="navBarContainer">
        <ul className="navigation">
          <Link href="/">
            <li>Home</li>
          </Link>

          <Link href="/posts">
            <li>Feed</li>
          </Link>
          <Link href="/new-post">
            <li>Create a post</li>
          </Link>
        </ul>
      </div>
    </div>
  );
}
