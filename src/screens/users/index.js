"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faUser as faUserSolid,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { deleteUser } from "@/actions/userActions";
import Button from "@/components/ui/button";

export default function UsersScreen({users}) {

  const handleDelete = async (selectedId) => {
      await deleteUser(selectedId);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-2xl text-gray-800">Users</h1>

        <Link
          href="/users/add"
          className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-black text-white
                     shadow-md hover:bg-gray-800 transition-colors"
          aria-label="Add user"
          title="Add user"
        >
          <FontAwesomeIcon icon={faPlus} />
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-100/80 px-6 py-3">
          <div className="grid grid-cols-12 text-sm font-semibold text-gray-600">
            <div className="col-span-1"></div>
            <div className="col-span-2">ID</div>
            <div className="col-span-7">Username</div>
            <div className="col-span-2 text-right">Action</div>
          </div>
        </div>

        <ul className="divide-y divide-gray-100">
          {users.map((u) => (
            <li key={u.id} className="px-6">
              <div className="grid grid-cols-12 items-center py-3">
                <div className="col-span-1">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ring-1 ring-gray-200">
                    <FontAwesomeIcon icon={faUserSolid} className="text-gray-400" />
                  </span>
                </div>

                <div className="col-span-2 text-gray-700">{u.id}</div>

                <div className="col-span-7 text-gray-700">{u.userName}</div>

                <div className="col-span-2">
                  <div className="flex items-center justify-end gap-4">
                    <Link
                      href={`/users/edit/${u.id}`}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Edit"
                      aria-label={`Edit ${u.username}`}
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </Link>
                    <Button
                      href={`/users/${u.id}/delete`}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      title="Edit"
                      aria-label={`Edit ${u.username}`}
                      onClick={()=> {
                        handleDelete(u.id)
                      }}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
