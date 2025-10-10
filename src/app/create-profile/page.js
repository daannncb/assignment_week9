import { currentUser } from "@clerk/nextjs/server";
import { db } from "../../../dbConnection";
import "../globals.css";

export default async function CreateProfilePage() {
  const user = await currentUser();

  const userData = {
    clerk_id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    emailAddress: user.emailAddresses[0].emailAddress,
  };
  async function handleSubmit(formData) {
    "use server";

    const biography = formData.get("biography");
    db.query(
      `INSERT INTO users (clerk_id, firstname, secondname, emailaddress, biography) VALUES ($1, $2, $3, $4, $5)`,
      [
        userData.clerk_id,
        userData.firstName,
        userData.lastName,
        userData.emailAddress,
        biography,
      ]
    );
  }

  return (
    <>
      <h1>Create Profile Page!</h1>
      <form action={handleSubmit} className="createProfileForm">
        <fieldset>
          <legend>Create your profile!</legend>
          <label name="firstName">
            First name:
            <input
              type="text"
              name="firstName"
              defaultValue={userData.firstName}
              readOnly
            ></input>
          </label>
          <label name="lastName">
            Last name:
            <input
              type="text"
              name="lastName"
              defaultValue={userData.lastName}
              readOnly
            ></input>
          </label>
          <label name="biography">
            Tell the world about yourself:
            <input type="text" name="biography"></input>
          </label>
          <button type="submit">Create Profile</button>
        </fieldset>
      </form>
    </>
  );
}

// redirect from clerk signup page works;
//TODO: import currentUser
// get clerk user ID
// don't let the user exit this page without submitting their data; else weird stuff will happen
// could add a does userID also have user_id in table? or is it okay because i have their names and email? probably okay actually
// display name, biography, likes, dislikes
// upload all of this AND userid from current id into profiles page, then we can apply auth to the rest of the site

//! prefill input forms with data from user
