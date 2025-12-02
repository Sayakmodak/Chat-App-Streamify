import toast from "react-hot-toast";

const notify = () => toast.success("Here is your toast.");

const HomePage = () => {
  return (
    <div>
      <button onClick={notify} className="mr-20">
        Click
      </button>
      HomePage
    </div>
  );
}

export default HomePage
