import { useEffect, useState } from "react";
import { Box, Typography, List, ListItem, Divider } from "@mui/material";

const StatsPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const entries = Object.entries(localStorage)
      .map(([code, value]) => {
        try {
          const parsed = JSON.parse(value);
          return { code, ...parsed };
        } catch {
          return null;
        }
      })
      .filter((item) => item?.originalUrl);

    setData(entries);
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4">📊 URL Analytics</Typography>
      <List>
        {data.map((entry) => (
          <div key={entry.code}>
            <ListItem>
              <Box>
                <Typography>
                  🔗 <strong>Shortcode:</strong> {entry.code}
                </Typography>
                <Typography>
                  🌐 <strong>Original:</strong> {entry.originalUrl}
                </Typography>
                <Typography>
                  👀 <strong>Clicks:</strong> {entry.clicks}
                </Typography>
                <Typography>
                  ⏰ <strong>Expires:</strong>{" "}
                  {entry.expiresAt
                    ? new Date(entry.expiresAt).toLocaleString()
                    : "Never"}
                </Typography>
              </Box>
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </Box>
  );
};

export default StatsPage;



