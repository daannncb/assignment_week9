import { notFound } from "next/navigation";

export default function PostPage() {
  throw new Error("Broken page");
  return (
    <div>
      <h1>I&apos;m an individual post</h1>
    </div>
  );
}
//! this wont work until DB query returns no id
