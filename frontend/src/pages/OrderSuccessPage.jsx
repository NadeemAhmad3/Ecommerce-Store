import { Box, Button, Paper, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { resetCurrentOrder, selectCurrentOrder } from '../features/order/OrderSlice'
import { selectUserInfo } from '../features/user/UserSlice'
import { orderSuccessAnimation } from '../assets'
import Lottie from 'lottie-react'
import { motion } from 'framer-motion'

export const OrderSuccessPage = () => {


    const navigate=useNavigate()
    const dispatch=useDispatch()
    const currentOrder=useSelector(selectCurrentOrder)
    const userDetails=useSelector(selectUserInfo)
    const {id}=useParams()

    const theme=useTheme()
    const is480=useMediaQuery(theme.breakpoints.down(480))

    useEffect(()=>{
        if(!currentOrder){
            navigate("/")
        }
    },[currentOrder])

  return (
    <Stack width={'100vw'} height={'100vh'} justifyContent={'center'} alignItems={'center'} sx={{ bgcolor: '#f5f5f5' }}>

        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
            <Stack 
                component={Paper} 
                boxShadow={is480 ? 'none' : "0 4px 20px rgba(0,0,0,0.08)"} 
                rowGap={1} 
                elevation={0} 
                p={is480 ? 3 : 4} 
                borderRadius={'16px'}
                justifyContent={'center'} 
                alignItems={'center'}
                sx={{ border: is480 ? 'none' : '1px solid #e0e0e0', maxWidth: '500px', mx: 2, bgcolor: '#fff', textAlign: 'center' }}
            >
                <Box 
                    width={'6rem'} 
                    height={'6rem'} 
                    sx={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        mb: 0,
                        // CSS filter to convert any color (e.g. purple) to our theme Red (#dc2626)
                        filter: 'brightness(0) saturate(100%) invert(27%) sepia(92%) saturate(3821%) hue-rotate(348deg) brightness(85%) contrast(93%)'
                    }}
                >
                    <Lottie animationData={orderSuccessAnimation} loop={false} />
                </Box>

                <Stack mt={0} justifyContent={'center'} alignItems={'center'} rowGap={0.5}>
                    <Typography variant='h6' fontWeight={600} color='text.secondary'>
                        Hey {userDetails?.name},
                    </Typography>
                    <Typography variant='h4' fontWeight={800} color='#111' sx={{ px: 2, lineHeight: 1.2 }}>
                        Your Order is Confirmed!
                    </Typography>
                    
                    <Box sx={{ mt: 0.5, mb: 1 }}>
                        <Typography 
                            variant='subtitle1' 
                            color='#dc2626' 
                            fontWeight={700} 
                            sx={{ 
                                bgcolor: 'rgba(220, 38, 38, 0.1)', 
                                px: 3, 
                                py: 1, 
                                borderRadius: '8px',
                                display: 'inline-block'
                            }}
                        >
                            Order #{currentOrder?._id || id}
                        </Typography>
                    </Box>

                    <Typography variant='body1' color='text.secondary' sx={{ mb: 1, px: 1 }}>
                        Thank you for shopping with us ❤️ We'll send you a shipping confirmation email as soon as your items ship.
                    </Typography>
                </Stack>

                <Stack mt={0} width={'100%'} spacing={1.5}>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                            fullWidth
                            component={Link} 
                            to={'/orders'} 
                            onClick={()=>dispatch(resetCurrentOrder())} 
                            size={is480 ? "medium" : "large"}  
                            variant='contained'
                            sx={{
                                bgcolor: '#dc2626',
                                color: '#fff',
                                py: 1.2,
                                fontWeight: 700,
                                borderRadius: '8px',
                                textTransform: 'none',
                                fontSize: '1rem',
                                boxShadow: '0 4px 14px 0 rgba(220, 38, 38, 0.39)',
                                '&:hover': {
                                    bgcolor: '#b91c1c',
                                    boxShadow: '0 6px 20px rgba(220, 38, 38, 0.23)'
                                }
                            }}
                        >
                            Track Order Status
                        </Button>
                    </motion.div>

                    <Button 
                        fullWidth
                        component={Link} 
                        to={'/'} 
                        onClick={()=>dispatch(resetCurrentOrder())} 
                        size={is480 ? "medium" : "large"}  
                        variant='outlined'
                        sx={{
                            borderColor: '#e0e0e0',
                            color: '#111',
                            py: 1.2,
                            fontWeight: 600,
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontSize: '1rem',
                            '&:hover': {
                                borderColor: '#bdbdbd',
                                bgcolor: '#f8f9fa'
                            }
                        }}
                    >
                        Continue Shopping
                    </Button>
                </Stack>
            </Stack>
        </motion.div>

    </Stack>
  )
}
