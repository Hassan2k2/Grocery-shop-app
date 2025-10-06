import React from "react";
import { Box } from "@mui/material";
import Card1 from "../assets/offer-5.webp";
import Card2 from "../assets/offer-4.webp";
import Card3 from "../assets/offer-3.webp";

const Coupons = () => {
  return (
    <Box sx={{ display: "flex", gap: 2 , margin:'20px'}}>
      <Box>
        <img src={Card1} alt="card" width={400} />
      </Box>
      <Box>
        <img src={Card2} alt="card" width={400} />
      </Box>
      <Box>
        <img src={Card3} alt="card" width={400} />
      </Box>
    </Box>
  );
};

export default Coupons;