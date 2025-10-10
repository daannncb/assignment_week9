import { notFound } from "next/navigation";
import { db } from "../../../../dbConnection";
//! individual posts in here

export default async function PostPage({ params }) {
  // throw new Error("Broken page");
  const post_id = (await params).postId;
  console.log("post id:", post_id);

  const data = await db.query(
    `SELECT post_id, title, body, to_char(post_date, 'FMDay FMDDth Month YYYY') FROM uposts WHERE post_id=${post_id}`
  );
  const post = await data.rows[0];
  console.log(post);
  return (
    <div>
      <h1>I&apos;m an individual post</h1>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p>{post.to_char}</p>
    </div>
  );
}
//! this wont work until DB query returns no id
