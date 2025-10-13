import { db } from "../../../dbConnection";
import Link from "next/link";

export default async function Users() {
  const query = await db.query(`SELECT id, firstname, secondname FROM users`);
  const users = await query.rows;
  console.log(users);

  return (
    <div>
      <h1>Users Page</h1>

      {users.map((user) => {
        return (
          <Link href={`/users/${user.id}`} key={user.id}>
            <div key={user.id}>
              <h1>
                {user.firstname} {user.secondname}
              </h1>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
