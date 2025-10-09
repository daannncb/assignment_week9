import "../app/styles/siteheader.css";
import { Knewave } from "next/font/google";
import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";

const knewave = Knewave({
  weight: "400",
  variable: "--font-knewave",
  subsets: ["latin"],
});

export default async function SiteHeader() {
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
          <SignOutButton></SignOutButton>
        </div>
      </div>
      <div className="navBarContainer">
        <ul className="navigation">
          <Link href="/">
            <li>Home</li>
          </Link>
          {/* <Link href={`/posts/${user_id}`}>
          <li>Your posts</li>
        </Link> */}
          <Link href="/feed">
            <li>Feed</li>
          </Link>
          <Link href="/posts/create">
            <li>Create a post</li>
          </Link>
        </ul>
      </div>
    </div>
  );
}
