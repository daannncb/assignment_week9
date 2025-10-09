//! feed would be for followed users only; stretch goal
"use client";
import { useUser } from "@clerk/nextjs";
//testing useUser - documentation says to use this where possible.
export default function Feed() {
  const user = useUser();
  console.log(user);
  return <h1>user testing</h1>;
}
