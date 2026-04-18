import React, { useEffect } from 'react'
import { CartItem } from './CartItem'
import { Button, Chip, Paper, Stack, Typography, Box, Grid, Divider, useMediaQuery, useTheme } from '@mui/material'
import { resetCartItemRemoveStatus, selectCartItemRemoveStatus, selectCartItems } from '../CartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { SHIPPING, TAXES } from '../../../constants'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

export const Cart = ({ checkout }) => {
    const items = useSelector(selectCartItems)
    const subtotal = items.reduce((acc, item) => item.product.price * item.quantity + acc, 0)
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
    const navigate = useNavigate()
    const theme = useTheme()
    const is900 = useMediaQuery(theme.breakpoints.down(900))

    const cartItemRemoveStatus = useSelector(selectCartItemRemoveStatus)
    const dispatch = useDispatch()

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        })
    }, [])

    useEffect(() => {
        if (items.length === 0) {
            navigate("/")
        }
    }, [items])

    useEffect(() => {
        if (cartItemRemoveStatus === 'fulfilled') {
            toast.success("Product removed from cart")
        }
        else if (cartItemRemoveStatus === 'rejected') {
            toast.error("Error removing product from cart, please try again later")
        }
    }, [cartItemRemoveStatus])

    useEffect(() => {
        return () => {
            dispatch(resetCartItemRemoveStatus())
        }
    }, [])

    return (
        <Stack justifyContent={'flex-start'} alignItems={'center'} mb={checkout ? 0 : '5rem'} sx={{ bgcolor: checkout ? 'transparent' : '#f5f5f5', minHeight: checkout ? 'auto' : '100vh', pb: checkout ? 0 : 10 }}>

            <Box sx={{ width: '100%', maxWidth: '1200px', mt: checkout ? 0 : '3rem', px: checkout ? 0 : { xs: 2, md: 4 } }}>
                
                {!checkout && (
                    <Stack flexDirection="row" alignItems="center" mb={4} gap={2}>
                        <ShoppingCartOutlinedIcon sx={{ fontSize: '2.5rem', color: '#111' }} />
                        <Typography variant="h4" fontWeight={800} sx={{ color: '#111' }}>
                            Shopping Cart
                        </Typography>
                        <Chip 
                            label={`${totalItems} Items`}
                            sx={{ bgcolor: 'rgba(220, 38, 38, 0.1)', color: '#dc2626', fontWeight: 700, borderRadius: '8px' }}
                        />
                    </Stack>
                )}

                <Grid container spacing={checkout ? 0 : 4}>
                    
                    {/* LEFT COLUMN: Cart Items */}
                    <Grid item xs={12} md={checkout ? 12 : 8}>
                        <Stack spacing={0}>
                            {items && items.map((item) => (
                                <CartItem 
                                    key={item._id} 
                                    id={item._id} 
                                    title={item.product.title} 
                                    brand={item.product.brand.name} 
                                    category={item.product.category.name} 
                                    price={item.product.price} 
                                    quantity={item.quantity} 
                                    thumbnail={item.product.thumbnail} 
                                    stockQuantity={item.product.stockQuantity} 
                                    productId={item.product._id} 
                                    isCheckout={checkout}
                                />
                            ))}
                        </Stack>
                    </Grid>

                    {/* RIGHT COLUMN: Order Summary */}
                    <Grid item xs={12} md={checkout ? 12 : 4}>
                        <Paper 
                            elevation={checkout ? 0 : 1}
                            sx={{
                                p: { xs: 3, md: 4 },
                                borderRadius: checkout ? '0px' : '8px',
                                border: checkout ? 'none' : '1px solid #e0e0e0',
                                position: checkout ? 'static' : 'sticky',
                                top: '2rem',
                                bgcolor: '#fff'
                            }}
                        >
                            {!checkout && (
                                <Typography variant="h6" fontWeight={800} mb={3} sx={{ color: '#111' }}>
                                    Order Summary
                                </Typography>
                            )}

                            <Stack spacing={2.5}>
                                {/* Subtotal line */}
                                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
                                    <Typography color="text.secondary" fontWeight={500}>Item(s) Subtotal</Typography>
                                    <Typography fontWeight={700}>${subtotal.toLocaleString()}</Typography>
                                </Stack>

                                {/* Checkout Specific Lines */}
                                {checkout && (
                                    <>
                                        <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
                                            <Typography color="text.secondary" fontWeight={500}>Shipping</Typography>
                                            <Typography fontWeight={700}>${SHIPPING}</Typography>
                                        </Stack>
                                        <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
                                            <Typography color="text.secondary" fontWeight={500}>Taxes</Typography>
                                            <Typography fontWeight={700}>${TAXES}</Typography> 
                                        </Stack>
                                    </>
                                )}

                                {!checkout && (
                                    <Box sx={{ p: 2, bgcolor: '#f8f9fa', borderRadius: '6px' }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Shipping & taxes will be calculated at checkout based on your delivery address.
                                        </Typography>
                                    </Box>
                                )}

                                <Divider sx={{ my: 1 }} />

                                {/* Total Line */}
                                <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems={'center'}>
                                    <Typography variant="h6" fontWeight={800} color="#111">
                                        Total
                                    </Typography>
                                    <Typography variant="h5" fontWeight={800} color="#dc2626">
                                        ${(subtotal + (checkout ? SHIPPING + TAXES : 0)).toLocaleString()}
                                    </Typography>
                                </Stack>
                            </Stack>

                            {/* Checkout Actions */}
                            {!checkout && (
                                <Stack mt={4} spacing={2}>
                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <Button 
                                            component={Link} 
                                            to="/checkout"
                                            fullWidth 
                                            variant="contained" 
                                            size="large"
                                            startIcon={<LockOutlinedIcon />}
                                            sx={{
                                                bgcolor: '#dc2626',
                                                color: '#fff',
                                                py: 1.5,
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                borderRadius: '8px',
                                                textTransform: 'none',
                                                boxShadow: '0 4px 14px 0 rgba(220, 38, 38, 0.39)',
                                                '&:hover': {
                                                    bgcolor: '#b91c1c',
                                                    boxShadow: '0 6px 20px rgba(220, 38, 38, 0.23)'
                                                }
                                            }}
                                        >
                                            Proceed to Checkout
                                        </Button>
                                    </motion.div>
                                    
                                    <Box textAlign="center">
                                        <Typography 
                                            component={Link} 
                                            to="/" 
                                            variant="body2" 
                                            sx={{
                                                textDecoration: 'none',
                                                color: '#dc2626',
                                                fontWeight: 600,
                                                '&:hover': { textDecoration: 'underline' }
                                            }}
                                        >
                                            or Continue Shopping
                                        </Typography>
                                    </Box>
                                </Stack>
                            )}

                        </Paper>
                    </Grid>

                </Grid>
            </Box>

        </Stack>
    )
}
