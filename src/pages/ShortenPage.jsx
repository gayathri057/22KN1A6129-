import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";

const ShortenPage = () => {
  const [url, setUrl] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [expiry, setExpiry] = useState("");
  const [shortLink, setShortLink] = useState("");

  const handleShorten = () => {
    if (!url) return alert("Please enter a valid URL.");

    const code = shortcode || Math.random().toString(36).substring(2, 8);
    const expiresAt = expiry ? new Date(expiry).getTime() : null;

    const data = {
      originalUrl: url,
      shortCode: code,
      createdAt: Date.now(),
      expiresAt,
      clicks: 0,
    };

    localStorage.setItem(code, JSON.stringify(data));
    setShortLink(`${window.location.origin}/${code}`);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4">🔗 URL Shortener</Typography>

      <TextField
        label="Enter URL"
        fullWidth
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        sx={{ mt: 2 }}
      />
      <TextField
        label="Custom Shortcode (optional)"
        fullWidth
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        sx={{ mt: 2 }}
      />
      <TextField
        label="Expiry Date (optional)"
        type="datetime-local"
        fullWidth
        onChange={(e) => setExpiry(e.target.value)}
        sx={{ mt: 2 }}
      />

      <Button variant="contained" onClick={handleShorten} sx={{ mt: 3 }}>
        Shorten URL
      </Button>

      {shortLink && (
        <Typography sx={{ mt: 2 }}>
          Shortened Link: <a href={shortLink}>{shortLink}</a>
        </Typography>
      )}
    </Box>
  );
};

export default ShortenPage;



