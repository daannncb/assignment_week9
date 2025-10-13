// import { currentUser } from "@clerk/nextjs/server";
//! complete list of posts in here

import { db } from "../../../dbConnection";
import Link from "next/link";
import "@/app/globals.css";

export default async function Posts() {
  const query = await db.query(
    `SELECT post_id, title, body FROM uposts ORDER BY post_date`
  );
  const posts = await query.rows;

  return (
    <div className="postsPageBox">
      <h1 className="largeHeader">Posts Page</h1>

      {posts.map((post) => {
        return (
          <Link href={`/posts/${post.post_id}`} key={post.post_id}>
            <div key={post.post_id} className="postBox">
              <h1 className="postHeader">{post.title}</h1>
              <p className="postBody">{post.body}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
