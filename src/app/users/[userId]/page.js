//! individual user display page

import { db } from "../../../../dbConnection";

export default async function ViewProfilePage({ params }) {
  const user_id = (await params).userId;
  const profileRes = await db.query(
    `SELECT firstname, secondname, biography, clerk_id FROM users WHERE id = '${user_id}'`
  );
  // for the sake of "security", i've tried to make this page use the id rather than clerk_id. not ideal but I think probably better than having clerk data in the url
  const userData = profileRes.rows[0];
  // select users posts and render beneath profile data

  const postRes = await db.query(
    `SELECT post_id, title, body, to_char(post_date, 'FMDay FMDDth Month YYYY') FROM uposts WHERE clerk_id = '${userData.clerk_id}'`
  );

  const postData = postRes.rows;
  console.log("postData:", postData);

  return (
    <div>
      <div>
        <h1>firstname: {userData.firstname}</h1>
        <h1>secondname: {userData.secondname}</h1>
        <h1>bio: {userData.biography}</h1>
        <h1>testing</h1>
      </div>
      <div>
        {postData.map((post) => {
          return (
            <div key={post.post_id}>
              <div>
                <h1>{post.title}</h1>
                <h1>{post.to_char}</h1>
              </div>
              <p>{post.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
