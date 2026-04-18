import { Stack, TextField, Typography ,Button, Menu, MenuItem, Select, Grid, FormControl, Radio, Paper, IconButton, Box, useTheme, useMediaQuery} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import React, { useEffect, useState } from 'react'
import { Cart } from '../../cart/components/Cart'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { addAddressAsync, selectAddressStatus, selectAddresses } from '../../address/AddressSlice'
import { selectLoggedInUser } from '../../auth/AuthSlice'
import { Link, useNavigate } from 'react-router-dom'
import { createOrderAsync, selectCurrentOrder, selectOrderStatus } from '../../order/OrderSlice'
import { resetCartByUserIdAsync, selectCartItems } from '../../cart/CartSlice'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { SHIPPING, TAXES } from '../../../constants'
import { toast } from 'react-toastify'
import {motion} from 'framer-motion'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

export const Checkout = () => {

    const status=''
    const addresses=useSelector(selectAddresses)
    const [selectedAddress,setSelectedAddress]=useState(addresses[0])
    const [selectedPaymentMethod,setSelectedPaymentMethod]=useState('COD')
    const { register, handleSubmit, watch, reset,formState: { errors }} = useForm()
    const dispatch=useDispatch()
    const loggedInUser=useSelector(selectLoggedInUser)
    const addressStatus=useSelector(selectAddressStatus)
    const navigate=useNavigate()
    const cartItems=useSelector(selectCartItems)
    const orderStatus=useSelector(selectOrderStatus)
    const currentOrder=useSelector(selectCurrentOrder)
    const orderTotal=cartItems.reduce((acc,item)=>(item.product.price*item.quantity)+acc,0)
    const theme=useTheme()
    const is900=useMediaQuery(theme.breakpoints.down(900))
    const is480=useMediaQuery(theme.breakpoints.down(480))
    
    useEffect(()=>{
        if(addressStatus==='fulfilled'){
            reset()
            toast.success('Address added successfully!', { theme: 'colored' })
        }
        else if(addressStatus==='rejected'){
            toast.error('Error adding your address', { theme: 'colored' })
        }
    },[addressStatus])

    useEffect(()=>{
        if(currentOrder && currentOrder?._id){
            dispatch(resetCartByUserIdAsync(loggedInUser?._id))
            navigate(`/order-success/${currentOrder?._id}`)
        }
    },[currentOrder])
    
    const handleAddAddress=(data)=>{
        const address={...data,user:loggedInUser._id}
        dispatch(addAddressAsync(address))
    }

    const handleCreateOrder=()=>{
        if(selectedAddress){
            const order={user:loggedInUser._id,item:cartItems,address:selectedAddress,paymentMode:selectedPaymentMethod,total:orderTotal+SHIPPING+TAXES}
            dispatch(createOrderAsync(order))
        }
        else{
            toast.error('Please select a Delivery Address to proceed', { theme: 'colored' })
        }
    }

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
        <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 4 } }}>
            
            <Stack flexDirection="row" alignItems="center" mb={4} gap={1}>
                <motion.div whileHover={{ x: -4 }}>
                    <IconButton component={Link} to={"/cart"} sx={{ color: '#111' }}>
                        <ArrowBackIcon />
                    </IconButton>
                </motion.div>
                <Typography variant="h4" fontWeight={800} sx={{ color: '#111' }}>Checkout</Typography>
            </Stack>

            <Grid container spacing={4}>
                {/* Left Side: Shipping & Payment */}
                <Grid item xs={12} md={7} lg={8}>
                    <Stack spacing={4}>
                        
                        {/* Add New Address Form */}
                        <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: '8px', border: '1px solid #e0e0e0' }}>
                            <Stack flexDirection="row" alignItems="center" gap={1.5} mb={3}>
                                <LocationOnOutlinedIcon sx={{ color: '#dc2626', fontSize: '1.8rem' }}/>
                                <Typography variant="h6" fontWeight={700}>Shipping Information</Typography>
                            </Stack>

                            <Stack component={'form'} noValidate spacing={3} onSubmit={handleSubmit(handleAddAddress)}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="Type (e.g. Home, Business)" variant="outlined" {...register("type",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="Phone Number" type="number" variant="outlined" {...register("phoneNumber",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField fullWidth size="small" label="Street Address" variant="outlined" {...register("street",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="Country" variant="outlined" {...register("country",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="City" variant="outlined" {...register("city",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="State / Province" variant="outlined" {...register("state",{required:true})}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth size="small" label="Postal Code" type="number" variant="outlined" {...register("postalCode",{required:true})}/>
                                    </Grid>
                                </Grid>

                                <Stack flexDirection={'row'} justifyContent={'flex-end'} gap={2} mt={2}>
                                    <Button color='inherit' variant='text' onClick={()=>reset()} sx={{ fontWeight: 600 }}>Reset</Button>
                                    <LoadingButton loading={status==='pending'} type='submit' variant='contained' sx={{ bgcolor: '#dc2626', color: '#fff', '&:hover': { bgcolor: '#b91c1c' }, px: 4, py: 1, fontWeight: 700, borderRadius: '6px', textTransform: 'none' }}>
                                        Add Address
                                    </LoadingButton>
                                </Stack>
                            </Stack>
                        </Paper>

                        {/* Existing Addresses */}
                        <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: '8px', border: '1px solid #e0e0e0' }}>
                            <Stack flexDirection="row" alignItems="center" gap={1.5} mb={3}>
                                <LocalShippingOutlinedIcon sx={{ color: '#dc2626', fontSize: '1.8rem' }}/>
                                <Typography variant="h6" fontWeight={700}>Select Delivery Address</Typography>
                            </Stack>

                            <Grid container spacing={2}>
                                {addresses.map((address, index) => (
                                    <Grid item xs={12} sm={6} key={address._id}>
                                        <Paper 
                                            elevation={0}
                                            onClick={() => setSelectedAddress(addresses[index])}
                                            sx={{ 
                                                p: 3, 
                                                border: selectedAddress === address ? '2px solid #dc2626' : '1px solid #e0e0e0',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                bgcolor: selectedAddress === address ? 'rgba(220, 38, 38, 0.02)' : '#fff',
                                                transition: 'all 0.2s',
                                                height: '100%',
                                                '&:hover': { border: selectedAddress === address ? '2px solid #dc2626' : '1px solid #bdbdbd' }
                                            }}
                                        >
                                            <Stack flexDirection="row" alignItems="center" gap={1} mb={2}>
                                                <Radio 
                                                    checked={selectedAddress === address} 
                                                    value={selectedAddress} 
                                                    onChange={() => setSelectedAddress(addresses[index])}
                                                    sx={{ p: 0, color: selectedAddress === address ? '#dc2626' : 'default', '&.Mui-checked': { color: '#dc2626' } }}
                                                />
                                                <Typography fontWeight={700} textTransform="capitalize">{address.type}</Typography>
                                            </Stack>
                                            
                                            <Box ml={4}>
                                                <Typography variant="body2" mb={0.5} fontWeight={500} color="text.primary">{address.street}</Typography>
                                                <Typography variant="body2" color="text.secondary" mb={1}>
                                                    {address.city}, {address.state} {address.postalCode}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">{address.country}</Typography>
                                                <Typography variant="subtitle2" mt={1.5} fontWeight={600}>📞 {address.phoneNumber}</Typography>
                                            </Box>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                            
                            {addresses.length === 0 && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 2, p: 2, bgcolor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e0e0e0' }}>
                                    No saved addresses found. Please add a new address above to continue.
                                </Typography>
                            )}
                        </Paper>

                        {/* Payment Method */}
                        <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: '8px', border: '1px solid #e0e0e0' }}>
                            <Stack flexDirection="row" alignItems="center" gap={1.5} mb={3}>
                                <PaymentOutlinedIcon sx={{ color: '#dc2626', fontSize: '1.8rem' }}/>
                                <Typography variant="h6" fontWeight={700}>Payment Method</Typography>
                            </Stack>

                            <Stack spacing={2}>
                                <Paper 
                                    elevation={0}
                                    onClick={() => setSelectedPaymentMethod('COD')}
                                    sx={{ 
                                        p: 2, 
                                        border: selectedPaymentMethod === 'COD' ? '2px solid #dc2626' : '1px solid #e0e0e0',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        bgcolor: selectedPaymentMethod === 'COD' ? 'rgba(220, 38, 38, 0.02)' : '#fff',
                                        display: 'flex', alignItems: 'center', gap: 2
                                    }}
                                >
                                    <Radio 
                                        value='COD' 
                                        checked={selectedPaymentMethod === 'COD'} 
                                        onChange={() => setSelectedPaymentMethod('COD')}
                                        sx={{ p: 0, '&.Mui-checked': { color: '#dc2626' } }}
                                    />
                                    <Box>
                                        <Typography fontWeight={700} color="text.primary">Cash on Delivery (COD)</Typography>
                                        <Typography variant="body2" color="text.secondary">Pay with cash when your order arrives.</Typography>
                                    </Box>
                                </Paper>

                                <Paper 
                                    elevation={0}
                                    onClick={() => setSelectedPaymentMethod('CARD')}
                                    sx={{ 
                                        p: 2, 
                                        border: selectedPaymentMethod === 'CARD' ? '2px solid #dc2626' : '1px solid #e0e0e0',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        bgcolor: selectedPaymentMethod === 'CARD' ? 'rgba(220, 38, 38, 0.02)' : '#fff',
                                        display: 'flex', alignItems: 'center', gap: 2
                                    }}
                                >
                                    <Radio 
                                        value='CARD' 
                                        checked={selectedPaymentMethod === 'CARD'} 
                                        onChange={() => setSelectedPaymentMethod('CARD')}
                                        sx={{ p: 0, '&.Mui-checked': { color: '#dc2626' } }}
                                    />
                                    <Box>
                                        <Typography fontWeight={700} color="text.primary">Credit or Debit Card</Typography>
                                        <Typography variant="body2" color="text.secondary">Secure online payment gateway.</Typography>
                                    </Box>
                                </Paper>
                            </Stack>
                        </Paper>

                    </Stack>
                </Grid>

                {/* Right Side: Order Summary */}
                <Grid item xs={12} md={5} lg={4}>
                    <Box sx={{ position: 'sticky', top: '2rem' }}>
                        <Typography variant='h5' fontWeight={800} mb={3} sx={{ color: '#111' }}>Order Summary</Typography>
                        
                        <Cart checkout={true}/>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ marginTop: '1rem' }}>
                            <LoadingButton 
                                fullWidth 
                                loading={orderStatus==='pending'} 
                                variant='contained' 
                                onClick={handleCreateOrder} 
                                size='large'
                                sx={{
                                    bgcolor: '#dc2626',
                                    color: '#fff',
                                    py: 1.5,
                                    fontWeight: 700,
                                    fontSize: '1.1rem',
                                    borderRadius: '8px',
                                    textTransform: 'none',
                                    boxShadow: '0 4px 14px 0 rgba(220, 38, 38, 0.39)',
                                    '&:hover': {
                                        bgcolor: '#b91c1c',
                                        boxShadow: '0 6px 20px rgba(220, 38, 38, 0.23)'
                                    }
                                }}
                            >
                                Pay and Order
                            </LoadingButton>
                        </motion.div>
                        
                        <Stack flexDirection="row" alignItems="center" justifyContent="center" gap={1} mt={3}>
                            <PaymentOutlinedIcon sx={{ color: '#9e9e9e', fontSize: '1.2rem' }} />
                            <Typography variant="caption" color="text.secondary" fontWeight={500}>
                                Encrypted and secure payments
                            </Typography>
                        </Stack>
                    </Box>
                </Grid>

            </Grid>
        </Box>
    </Box>
  )
}
