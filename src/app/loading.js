import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-3 text-gray-600">
      <FontAwesomeIcon
        icon={faSpinner}
        className="animate-spin text-gray-500 w-12 h-12"
      />
      <h1 className="text-sm font-medium">Loading...</h1>
    </div>
  );
}
