// import { currentUser } from "@clerk/nextjs/server";
//! complete list of posts in here

import { db } from "../../../dbConnection";
import Link from "next/link";

export default async function Posts() {
  // const user = await currentUser();
  // const name = user.name;
  // console.log(user);
  // console.log(user.id);
  // console.log(user.firstName);
  // console.log(user.lastName);

  //get posts
  //map posts
  const query = await db.query(
    `SELECT post_id, title, body FROM uposts ORDER BY post_date`
  );
  const posts = await query.rows;
  console.log(posts);

  return (
    <div>
      <h1>Posts Page</h1>

      {posts.map((post) => {
        return (
          <Link href={`/posts/${post.post_id}`} key={post.post_id}>
            <div key={post.post_id}>
              <h1>{post.title}</h1>
              <p>{post.body}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
