"use client";

import { loginUser } from "@/actions/authActions";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Label from "@/components/ui/label";

const Login = () => {
  return (
    <div className="h-screen bg-gray-50 flex justify-center items-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Login</h1>

        <form className="space-y-6" action={loginUser}>
          <div className="space-y-2">
            <Label>UserName</Label>
            <Input
              type="text"
              name="userName"
              placeholder="Enter username"
              required
              className="w-full rounded-md border border-gray-300 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              placeholder="Enter password"
              required
              minLength={8}
              className="w-full rounded-md border border-gray-300 bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition-colors"
          >
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
