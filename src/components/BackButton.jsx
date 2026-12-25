import { useNavigate } from "react-router-dom";

/** Fixed top-left button that returns to the homepage. */
export default function BackButton({ fallback = "/" }) {
  const navigate = useNavigate();
  const onClick = () => navigate(fallback);
  return (
    <button type="button" className="back-btn" onClick={onClick} aria-label="Go back">
      Back
    </button>
  );
}
