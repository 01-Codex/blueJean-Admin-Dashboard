import EditUser from "@/screens/users/edit";
import { getUniqueUser } from "@/actions/userActions";

const EditUserPage = async ({params}) => {
    const userData = await getUniqueUser(params.userId);

    return(
        <>
            <EditUser user={userData}/>
        </>
    )
}

export default EditUserPage;