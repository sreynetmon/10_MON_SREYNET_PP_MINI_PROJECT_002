"use server";

import { signIn } from "../auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(data) {
  console.log("data in action: ", data);
  const { email, password } = data;
  console.log("this is email :", email);
  try {
    const res = await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
    });
    if (res && res.error) {
      throw new Error("Error");
    }
    console.log("res from server :", res);
    return res;
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    throw new Error("Login failed!");
  }
}

export async function signUpAction(data) {
  try {
    const res = await signUpService(data);

    if (!res?.success) {
      throw new Error(res?.message || "Register failed");
    }

    redirect("/login");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { error: error.message };
  }
}

export async function logoutAction() {
  await signOut({redirectTo : "/"})
}

