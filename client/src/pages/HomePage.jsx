import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getUser } from "../../../server/src/controller/auth.controller.js";

const HomePage = () => {
  const me = async () => {
    const res = await axios.get("http://localhost:4000/api/auth/me", getUser);
    return res.data;
  };

  const { isPending, data, isSuccess, error } = useQuery({
    queryKey: ["todos"],
    queryFn: me,
  });

  if(isSuccess){
    console.log(data);
  }
  else{
    console.log(error);
  }

  return (
    <div>
      HomePage
    </div>
  );
}

export default HomePage
