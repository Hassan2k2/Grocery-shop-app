import { Backdrop, Box, Button, CircularProgress, Fade, Grid, Modal, Typography } from '@mui/material';
import React, { useRef, useState } from 'react';
import { styleProductModal } from '../assets/style';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarBorderIcon from '@mui/icons-material/StarBorder';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import { ProductData } from '../utils/dummyData';

const ProductDetailModal = (props) => {
    const{ open, handleClose, currentProductId } = props;

    const selectedProduct = ProductData.find((product) => product.id === currentProductId);
    console.log(selectedProduct);
  return (
    <Modal
      open={open}
      onClose={handleClose}
      closeAfterTransition
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Fade in={open}>
        <Box sx={styleProductModal}>
          {selectedProduct ? (
            <Box sx={{ flexGrow: 1, p: 4 }}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
                <SwiperSlide>
                  <img src={selectedProduct?.img} alt="" />
                </SwiperSlide>
                <SwiperSlide>Slide 2</SwiperSlide>
                <SwiperSlide>Slide 3</SwiperSlide>
                <SwiperSlide>Slide 4</SwiperSlide>
                <SwiperSlide>Slide 5</SwiperSlide>
                <SwiperSlide>Slide 6</SwiperSlide>
                <SwiperSlide>Slide 7</SwiperSlide>
                <SwiperSlide>Slide 8</SwiperSlide>
                <SwiperSlide>Slide 9</SwiperSlide>
              </Swiper>
            </Grid>
            <Grid size={6} >
              <Box sx={{ display: 'flex', justifyContent: 'space-between',  p: 2 }}>
                <Box>
                  <Typography variant='h4'>
                    {selectedProduct?.productName}
                  </Typography>
                  <Typography variant='body1'>{selectedProduct?.weight}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <FavoriteBorderIcon/>
                  <Button variant="contained">
                    2 <StarBorderIcon/>
                  </Button>
                </Box>
              </Box>
              <Box>
                <Typography variant='body1' sx={{ p: 2 }}>
                  clementine is a tangor, a citrus fruit hybrid between a willowleaf mandarin orange and a sweet orange, named for its late 19th-century discoverer. The exterior is a deep orange colour with a smooth, glossy appearance.
                </Typography>
                <Box>
                  <Typography variant='body1' sx={{ p: 2 }}>
                    {selectedProduct?.price}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
          </Box>
          ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center',  p: 12 }}>
            <CircularProgress color="inherit" />
          </Box>
        )}
        </Box> 
      </Fade>
    </Modal>
  );
};

export default ProductDetailModal;