import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const RedirectPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem(code);
    if (data) {
      const parsed = JSON.parse(data);

      const isExpired =
        parsed.expiresAt && Date.now() > Number(parsed.expiresAt);
      if (isExpired) {
        alert("This link has expired.");
        return navigate("/");
      }

      parsed.clicks = (parsed.clicks || 0) + 1;
      localStorage.setItem(code, JSON.stringify(parsed));
      window.location.href = parsed.originalUrl;
    } else {
      alert("Invalid shortcode.");
      navigate("/");
    }
  }, [code, navigate]);

  return <p>Redirecting...</p>;
};

export default RedirectPage;




