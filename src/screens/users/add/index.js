"use client";

import Link from "next/link";
import Label from "@/components/ui/label";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { createUser } from "@/actions/userActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronDown, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useSearchParams } from "next/navigation";

export default function AddUserScreen() {

  const sp = useSearchParams();
  const errorMessage = sp.get("errorMessage");

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-3">
        <Link
          href="/users"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
          aria-label="Back"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
        <h1 className="text-3xl font-semibold text-gray-800">Add Users</h1>
      </div>

      <form
        action={createUser}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-14 max-w-6xl"
      >
        {
          errorMessage && (
            <div className="col-span-2 rounded-xl px-5 py-3 bg-red-50 ">
              <span className="text-red-500 col-span-2 text-md my-0 font-500">{errorMessage}</span>
            </div>
          )
        }
        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Username
          </Label>
          <Input
            type="text"
            name="userName"
            placeholder="Enter username"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            User Type
          </Label>
          <div className="relative">
            <select
              name="userType"
              defaultValue=""
              className="h-14 w-full appearance-none rounded-l-xl border border-gray-200 bg-gray-50
                         pr-16 pl-5 text-gray-700 placeholder:text-gray-400
                         shadow-[inset_0_1px_0_rgba(0,0,0,0.03)]
                         focus:bg-white focus:border-gray-300 focus:outline-none
                         focus:ring-4 focus:ring-gray-100"
            >
              <option value="" disabled>
                Select user type
              </option>
              <option value="Super Admin">Super Admin</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
            </select>

            <div className="pointer-events-none absolute right-0 top-0 h-14 w-14 rounded-r-xl
                            border border-l-0 border-gray-200 bg-gray-50
                            flex items-center justify-center">
              <FontAwesomeIcon icon={faChevronDown} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Password
          </Label>
          <Input
            type="password"
            name="password"
            placeholder="Enter password"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-[22px] text-gray-600 font-medium" required>
            Confirm password
          </Label>
          <Input
            type="password"
            name="confirmPassword"
            placeholder="Enter password"
          />
        </div>

        <div className="md:col-span-2">
          <Button
            className="inline-flex items-center gap-3 h-12 px-7 rounded-xl
                       bg-emerald-500 text-white font-semibold tracking-wider uppercase
                       hover:bg-emerald-600 active:scale-[.99] transition
                       shadow-[0_6px_16px_rgba(16,185,129,0.25)]"
            type="submit"
          >
            Submit
            <FontAwesomeIcon icon={faChevronRight} className="opacity-90" />
          </Button>
        </div>
      </form>
    </div>
  );
}
