import UsersScreen from "@/screens/users";
import { getUsers } from "@/actions/userActions";

export default async function UsersPage() {
    await new Promise((r) => setTimeout(r, 2000));
    const users = await getUsers();

    return(
        <UsersScreen users={users} />
    )
}