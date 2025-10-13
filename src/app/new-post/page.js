//! form for adding a new post. get user Id, insert into table

import { db } from "../../../dbConnection";
import { auth, currentUser } from "@clerk/nextjs/server";
import "@/app/globals.css";

export default async function NewPost() {
  //query to get user id? available in clerk - import user/ currentUser()
  //needs a submit button
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) {
    return <div>You are not signed in, please sign in.</div>;
  }

  const clerk_id = (await currentUser()).id;

  async function handleSubmit(formData) {
    "use server";

    const post_date = new Date();
    const post_title = formData.get("postTitle");
    const post_body = formData.get("postBody");

    await db.query(
      `INSERT INTO uposts (title, body, post_date, clerk_id) VALUES ($1, $2, $3, $4)`,
      [post_title, post_body, post_date, clerk_id]
    );
  }

  {
    return (
      <div>
        <div>
          <form action={handleSubmit}>
            <fieldset className="fieldset">
              <legend>Add a post:</legend>
              <label htmlFor="postTitle" aria-required>
                What would you like to title your post?
              </label>
              <input
                type="textArea"
                name="postTitle"
                className="postTitleBox"
              />
              <label htmlFor="postBody">What would you like to say?</label>
              <input type="textArea" name="postBody" className="postBodyBox" />
              <button type="submit">Post</button>
            </fieldset>
          </form>
        </div>
      </div>
    );
  }
}
