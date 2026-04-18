import { Avatar, Button, Paper, Stack, Typography, useTheme, TextField, useMediaQuery, Box, Divider } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectUserInfo } from '../UserSlice'
import { addAddressAsync, resetAddressAddStatus, resetAddressDeleteStatus, resetAddressUpdateStatus, selectAddressAddStatus, selectAddressDeleteStatus, selectAddressErrors, selectAddressStatus, selectAddressUpdateStatus, selectAddresses } from '../../address/AddressSlice'
import { Address } from '../../address/components/Address'
import { useForm } from 'react-hook-form'
import { LoadingButton } from '@mui/lab'
import { toast } from 'react-toastify'
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

export const UserProfile = () => {

    const dispatch = useDispatch()
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm()
    const status = useSelector(selectAddressStatus)
    const userInfo = useSelector(selectUserInfo)
    const addresses = useSelector(selectAddresses)
    const theme = useTheme()
    const [addAddress, setAddAddress] = useState(false)

    const addressAddStatus = useSelector(selectAddressAddStatus)
    const addressUpdateStatus = useSelector(selectAddressUpdateStatus)
    const addressDeleteStatus = useSelector(selectAddressDeleteStatus)

    const is900 = useMediaQuery(theme.breakpoints.down(900))
    const is480 = useMediaQuery(theme.breakpoints.down(480))

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        })
    }, [])

    useEffect(() => {
        if (addressAddStatus === 'fulfilled') {
            toast.success("Address added")
        }
        else if (addressAddStatus === 'rejected') {
            toast.error("Error adding address, please try again later")
        }
    }, [addressAddStatus])

    useEffect(() => {
        if (addressUpdateStatus === 'fulfilled') {
            toast.success("Address updated")
        }
        else if (addressUpdateStatus === 'rejected') {
            toast.error("Error updating address, please try again later")
        }
    }, [addressUpdateStatus])

    useEffect(() => {
        if (addressDeleteStatus === 'fulfilled') {
            toast.success("Address deleted")
        }
        else if (addressDeleteStatus === 'rejected') {
            toast.error("Error deleting address, please try again later")
        }
    }, [addressDeleteStatus])

    useEffect(() => {
        return () => {
            dispatch(resetAddressAddStatus())
            dispatch(resetAddressUpdateStatus())
            dispatch(resetAddressDeleteStatus())
        }
    }, [])

    const handleAddAddress = (data) => {
        const address = { ...data, user: userInfo._id }
        dispatch(addAddressAsync(address))
        setAddAddress(false)
        reset()
    }

    return (
        <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
            <Box sx={{ width: '100%', maxWidth: '800px', mx: 'auto', px: { xs: 2, md: 4 } }}>
                
                {/* Header Profile Section */}
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: { xs: 3, md: 4 }, 
                        borderRadius: '12px', 
                        border: '1px solid #e0e0e0',
                        mb: 4,
                        bgcolor: '#fff'
                    }}
                >
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center">
                        <Avatar 
                            sx={{ 
                                width: { xs: 80, sm: 100 }, 
                                height: { xs: 80, sm: 100 }, 
                                bgcolor: '#dc2626', 
                                color: '#fff',
                                boxShadow: '0 4px 14px rgba(220, 38, 38, 0.3)'
                            }}
                        >
                            <PersonOutlineIcon sx={{ fontSize: '3rem' }} />
                        </Avatar>
                        <Stack alignItems={{ xs: 'center', sm: 'flex-start' }} spacing={0.5}>
                            <Typography variant="overline" color="text.secondary" fontWeight={600} sx={{ letterSpacing: '1px' }}>
                                ACCOUNT INFO
                            </Typography>
                            <Typography variant="h5" fontWeight={800} color="#111">
                                {userInfo?.name || 'Customer'}
                            </Typography>
                            <Typography color="text.secondary" fontWeight={500}>
                                {userInfo?.email}
                            </Typography>
                        </Stack>
                    </Stack>
                </Paper>

                {/* Addresses Section */}
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: { xs: 2, md: 4 }, 
                        borderRadius: '12px', 
                        border: '1px solid #e0e0e0',
                        bgcolor: '#fff'
                    }}
                >
                    <Stack flexDirection={'row'} alignItems={'center'} justifyContent={'space-between'} mb={3}>
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Avatar sx={{ bgcolor: 'rgba(220, 38, 38, 0.1)', color: '#dc2626', width: 40, height: 40 }}>
                                <LocationOnOutlinedIcon />
                            </Avatar>
                            <Typography variant="h6" fontWeight={700} color="#111">Address Book</Typography>
                        </Stack>
                        
                        {!addAddress && (
                            <Button 
                                onClick={() => setAddAddress(true)} 
                                startIcon={<AddBoxOutlinedIcon />} 
                                variant="contained"
                                sx={{ 
                                    bgcolor: '#dc2626', 
                                    textTransform: 'none', 
                                    fontWeight: 600,
                                    borderRadius: '6px',
                                    '&:hover': { bgcolor: '#b91c1c' },
                                    boxShadow: 'none'
                                }}
                            >
                                Add New
                            </Button>
                        )}
                    </Stack>

                    <Divider sx={{ mb: 4 }} />

                    {/* Add Address Form */}
                    {addAddress && (
                        <Box 
                            component="form" 
                            noValidate 
                            onSubmit={handleSubmit(handleAddAddress)} 
                            sx={{ 
                                p: 3, 
                                mb: 4, 
                                bgcolor: '#f8f9fa', 
                                borderRadius: '8px', 
                                border: '1px dashed #bdbdbd' 
                            }}
                        >
                            <Typography variant="subtitle1" fontWeight={700} mb={3} color="#111">Add a new delivery address</Typography>
                            <Stack rowGap={3}>
                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">ADDRESS TYPE *</Typography>
                                        <TextField size="small" placeholder="E.g. Home, Office" {...register("type", { required: true })} />
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">PHONE NUMBER *</Typography>
                                        <TextField size="small" type="number" placeholder="Contact number" {...register("phoneNumber", { required: true })} />
                                    </Stack>
                                </Stack>

                                <Stack>
                                    <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">STREET ADDRESS *</Typography>
                                    <TextField size="small" placeholder="House number and street name" {...register("street", { required: true })} />
                                </Stack>

                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">CITY *</Typography>
                                        <TextField size="small" placeholder="City" {...register("city", { required: true })} />
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">STATE *</Typography>
                                        <TextField size="small" placeholder="State/Province" {...register("state", { required: true })} />
                                    </Stack>
                                </Stack>

                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">POSTAL CODE *</Typography>
                                        <TextField size="small" type="number" placeholder="ZIP/Postal Code" {...register("postalCode", { required: true })} />
                                    </Stack>
                                    <Stack flex={1}>
                                        <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">COUNTRY *</Typography>
                                        <TextField size="small" placeholder="Country" {...register("country", { required: true })} />
                                    </Stack>
                                </Stack>

                                <Stack direction="row" justifyContent="flex-end" spacing={2} pt={1}>
                                    <Button 
                                        color="inherit" 
                                        onClick={() => { setAddAddress(false); reset(); }}
                                        sx={{ textTransform: 'none', fontWeight: 600 }}
                                    >
                                        Cancel
                                    </Button>
                                    <LoadingButton 
                                        loading={status === 'pending'} 
                                        type="submit" 
                                        variant="contained"
                                        sx={{ bgcolor: '#111', color: '#fff', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#333' } }}
                                    >
                                        Save Address
                                    </LoadingButton>
                                </Stack>
                            </Stack>
                        </Box>
                    )}

                    {/* Mapping Addresses */}
                    <Stack rowGap={3}>
                        {addresses.length > 0 ? (
                            addresses.map((address) => (
                                <Address 
                                    key={address._id} 
                                    id={address._id} 
                                    city={address.city} 
                                    country={address.country} 
                                    phoneNumber={address.phoneNumber} 
                                    postalCode={address.postalCode} 
                                    state={address.state} 
                                    street={address.street} 
                                    type={address.type} 
                                />
                            ))
                        ) : (
                            <Box sx={{ py: 6, textAlign: 'center', bgcolor: '#fafafa', borderRadius: '8px', border: '1px dashed #e0e0e0' }}>
                                <Typography variant="h6" color="#757575" fontWeight={600} mb={1}>No addresses found</Typography>
                                <Typography variant="body2" color="text.secondary">Add a delivery address to make checkout faster.</Typography>
                            </Box>
                        )}
                    </Stack>
                </Paper>
            </Box>
        </Box>
    )
}
