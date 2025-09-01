import Button from "react-bootstrap/esm/Button";
import { useAuth } from "../../context/AuthContext";

function ProfilePage() {

    const {logout} = useAuth()

    return(
        <div>
            <h2>Profile</h2>
            <Button variant="danger" onClick={logout}><i className="bi bi-dash-circle"></i></Button>
        </div>
    )
}

export default ProfilePage