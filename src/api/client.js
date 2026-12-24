import { getAuth } from "firebase/auth";
import { app } from "../firebase/firebase.config";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

// Firebase refreshes the token by itself when it is about to expire
const authHeader = async () => {
  const user = getAuth(app).currentUser;
  if (!user) throw new Error("Please log in");
  return { authorization: `Bearer ${await user.getIdToken()}` };
};

// One place for every API call: builds the URL, sends JSON and turns
// non-2xx answers into errors, so callers can rely on the data they get.
// Pass `auth: true` for endpoints that belong to the logged-in member.
export const request = async (path, { method, body, auth = false } = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      ...(body !== undefined && { "content-type": "application/json" }),
      ...(auth && (await authHeader())),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    const error = new Error(data?.message || "Something went wrong");
    error.status = response.status;
    throw error;
  }
  return data;
};
