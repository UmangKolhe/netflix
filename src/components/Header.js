import { signOut } from "firebase/auth";
import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector(store=>store.user)

  function handleSignOut() {
    signOut(auth)
      .then(() => {
        // Sign-out successful.

        navigate("/");
      })
      .catch((error) => {
        // An error happened.
        navigate("/error");
      });
  }
  return (
    <div className="flex justify-between items-center w-full z-10 absolute py-2 px-8 bg-gradient-to-b from-black">
      <img
        className="w-44"
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="netflixlogo"
      />
     
     
    { user && ( <div>
       
        <button
          onClick={handleSignOut}
          className="text-white bg-red-500 rounded py-2 px-4 text-2xl"
        >
          {" "}
          Sign Out{" "} <span>{user.displayName
}</span>
        </button>

      </div>)

    }
    </div>
  );
};

export default Header;
