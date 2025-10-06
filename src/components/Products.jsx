import React, { useState } from "react";
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { ProductData } from "../utils/dummyData";
import Grid from '@mui/material/Grid';
import ProductDetailModal from "./ProductDetailModal";

const Products = () => {
  const [open, setOpen] = useState(false);

  const [currentProductId, setProductDetailsId] = useState({});

  const handleOpen = (productDetails) => {

    setProductDetailsId(productDetails.id);
    setOpen(true);
    };
  const handleClose = () => setOpen(false);

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={2}>
          {ProductData?.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <Card sx={{ width: 300, p: 5 }}>
                <img
                  onClick={() => handleOpen(product)}
                  src={product.img}
                  alt={product.productName}
                  style={{ cursor: "pointer" }}
                />
                <Typography variant="h6">{product.productName}</Typography>
                <Typography variant="subtitle1">{product.weight}</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                  <Box>
                    <Typography variant="h5">
                      ${product.price}
                    </Typography>
                  </Box>
                  <Box sx={{ borderRadius: "50px", border: "1px solid #009f7f", color: "#009f7f" }}>
                    <Button
                      sx={{
                        color: "#009f7f"
                      }}
                    >
                      <AddShoppingCartIcon />Cart
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
      {open &&(
      <ProductDetailModal 
        open={open} 
        handleClose={handleClose}
        currentProductId={currentProductId}
      />
      )}
    </>
  );
};

export default Products;