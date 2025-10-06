import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';

const Basket = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        right: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        bgcolor: '#009F7F',
        p: 2,
        borderTopLeftRadius: '8px',
        borderBottomLeftRadius: '8px',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 1300, // above most content
      }}
    >
      <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1 }} variant='body1'>
        <ShoppingBasketIcon /> 0 items
      </Typography>
      <Button
        sx={{
          color: '#009F7F',
          backgroundColor: 'white',
          marginTop: '10px',
          '&:hover': { backgroundColor: '#e0f2f1' },
        }}
      >
        $0.00
      </Button>
    </Box>
  )
}

export default Basket