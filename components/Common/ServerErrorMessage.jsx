import Text1 from "./Typography/Text1";
import Title from "./Typography/Title";

function ServerErrorMessage({ message }) {
  return (
    <div className="min-h-screen flex items-center justify-center container">
      <Text1 responsive className="text-red-500 " style={{lineHeight:"5rem !important"}}>
        {message ||
          "Oops! Something went wrong on our end. Our team has been notified and we're working to fix it. Please try again later."}
      </Text1>
    </div>
  );
}

export default ServerErrorMessage;
