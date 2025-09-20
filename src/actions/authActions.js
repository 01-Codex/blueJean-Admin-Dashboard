"use server";

import { getCookie, setCookie } from "@/lib/cookies";
import { db } from "@/lib/db";
import { createJWT, verifyJWT } from "@/lib/utils";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginUser(formData) {
  const userName = formData.get("userName")?.toString().trim();
  const password = formData.get("password")?.toString() ?? "";

  if (!userName || !password) {
    return redirect(`/login?errorMessage=Invalid credentials. Please try again.`);
  }

  const user = await db.adminUser.findUnique({
    where: { userName },
  });

  if (!user || !user.password) {
    return redirect(`/login?errorMessage=Invalid credentials. Please try again.`);
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return redirect(`/login?errorMessage=Invalid credentials. Please try again.`);
  }

  const token = await createJWT({ id: user.id, userName: user.userName, userType: user.userType });

  setCookie("jwt_token", token, {
    maxAge: 2 * 60 * 60,
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/");
}

export async function jwtTokenVerification() {
  const token = getCookie("jwt_token");

  if (!token) {
    await deleteCookie("jwt_token");
    return redirect("/login");
  }

  try {
    const tokenData = await verifyJWT(token);
    if (!tokenData) throw new Error("Invalid token");
    return tokenData;
  } catch {
    await deleteCookie("jwt_token");
    return redirect("/login");
  }
}

export async function getUserData() {
  const decodedToken = await jwtTokenVerification();
  const userData = await db.adminUser.findUnique({
    where: { id: decodedToken.id },
  });
  return userData;
}

export async function deleteCookie(name) {
  cookies().delete(name);
}

export async function logoutUser() {
  await deleteCookie("jwt_token");
  redirect("/login");
}
