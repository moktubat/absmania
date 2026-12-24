import { request } from "./client";

// Save the logged-in member (answers insertedId: null if they already exist).
// The server takes the email from the login token.
export const saveUser = ({ name, image }) =>
  request("/users", {
    method: "POST",
    auth: true,
    body: { name: name || "", image: image || "" },
  });
