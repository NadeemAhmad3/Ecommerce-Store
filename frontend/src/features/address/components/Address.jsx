import { LoadingButton } from '@mui/lab'
import { Button, Paper, Stack, TextField, Typography, useMediaQuery, useTheme, Box, Chip } from '@mui/material'
import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from 'react-redux'
import { deleteAddressByIdAsync, selectAddressErrors, selectAddressStatus, updateAddressByIdAsync } from '../AddressSlice'
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';

export const Address = ({id,type,street,postalCode,country,phoneNumber,state,city}) => {

    const theme=useTheme()
    const dispatch=useDispatch()
    const {register,handleSubmit,watch,reset,formState: { errors }} = useForm()
    const [edit,setEdit]=useState(false)
    const [open, setOpen] = useState(false);
    const status=useSelector(selectAddressStatus)
    const error=useSelector(selectAddressErrors)
    
    const is480=useMediaQuery(theme.breakpoints.down(480))

    const handleRemoveAddress=()=>{
        dispatch(deleteAddressByIdAsync(id))
    }

    const handleUpdateAddress=(data)=>{
        const update={...data,_id:id}
        setEdit(false)
        dispatch(updateAddressByIdAsync(update))
    }


  return (
    <Paper 
        elevation={0}
        sx={{
            width: '100%', 
            borderRadius: '8px', 
            border: '1px solid #e0e0e0',
            overflow: 'hidden',
            bgcolor: '#fff',
            transition: 'box-shadow 0.2s',
            '&:hover': { boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }
        }}
    >
                                        
        {/* address type Ribbon */}
        <Box sx={{ bgcolor: 'rgba(220, 38, 38, 0.05)', px: 3, py: 1.5, borderBottom: '1px solid rgba(220, 38, 38, 0.1)', display: 'flex', alignItems: 'center' }}>
            <Chip 
                label={type?.toUpperCase()} 
                size="small" 
                sx={{ 
                    bgcolor: '#dc2626', 
                    color: '#fff', 
                    fontWeight: 700, 
                    fontSize: '0.7rem',
                    letterSpacing: '0.5px' 
                }} 
            />
        </Box>

        {/* address details */}
        <Box 
            p={{ xs: 2, sm: 3 }} 
            position={'relative'} 
            component={'form'} 
            noValidate 
            onSubmit={handleSubmit(handleUpdateAddress)}
        >

            {/* if the edit is true then this update form shows*/}
            {
                edit?
                (   
                    // update address form
                    <Stack rowGap={3} mb={3}>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">ADDRESS TYPE</Typography>
                                <TextField size="small" {...register("type",{required:true,value:type})}/>
                            </Stack>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">PHONE NUMBER</Typography>
                                <TextField size="small" type='number' {...register("phoneNumber",{required:true,value:phoneNumber})}/>
                            </Stack>
                        </Stack>

                        <Stack>
                            <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">STREET ADDRESS</Typography>
                            <TextField size="small" {...register("street",{required:true,value:street})}/>
                        </Stack>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">CITY</Typography>
                                <TextField size="small" {...register("city",{required:true,value:city})}/>
                            </Stack>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">STATE</Typography>
                                <TextField size="small" {...register("state",{required:true,value:state})}/>
                            </Stack>
                        </Stack>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">POSTAL CODE</Typography>
                                <TextField size="small" type='number' {...register("postalCode",{required:true,value:postalCode})}/>
                            </Stack>
                            <Stack flex={1}>
                                <Typography variant="caption" fontWeight={600} mb={0.5} color="text.secondary">COUNTRY</Typography>
                                <TextField size="small" {...register("country",{required:true,value:country})}/>
                            </Stack>
                        </Stack>
                    </Stack>
                ):(
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={{ xs: 3, sm: 0 }}>
                    <Box sx={{ color: '#757575', display: { xs: 'none', sm: 'block' } }}>
                        <LocationCityOutlinedIcon sx={{ fontSize: '2rem' }} />
                    </Box>
                    <Box>
                        <Typography variant="body1" fontWeight={700} color="#111" gutterBottom>
                            {street}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={0.5}>
                            {city}, {state} {postalCode}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={0.5}>
                            {country}
                        </Typography>
                        <Stack direction="row" spacing={1} mt={1.5} alignItems="center">
                            <Typography variant="caption" fontWeight={700} color="#111">PHONE:</Typography>
                            <Typography variant="body2" color="text.secondary">{phoneNumber}</Typography>
                        </Stack>
                    </Box>
                </Stack>
                )
            }

            {/* action buttons */}
            <Stack 
                position={is480 ? "static" : edit ? "static" : 'absolute'} 
                bottom={24}   
                right={24} 
                mt={is480 ? 2 : 0} 
                flexDirection={'row'} 
                justifyContent={is480 ? 'flex-end' : 'flex-end'}
                columnGap={1.5}
            >

                {/* if edit is true, then save changes button is shown instead of edit*/}
                {
                    edit ? (
                        <LoadingButton 
                            loading={status==='pending'} 
                            size='small' 
                            type='submit' 
                            variant='contained'
                            sx={{ bgcolor: '#111', color: '#fff', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#333' } }}
                        >
                            Save Changes
                        </LoadingButton>
                    ) : (
                        <Button 
                            size='small' 
                            onClick={()=>setEdit(true)} 
                            variant='outlined'
                            sx={{ borderColor: '#e0e0e0', color: '#111', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#f8f9fa', borderColor: '#bdbdbd' } }}
                        >
                            Edit
                        </Button>
                    )
                }

                {/* if edit is true then cancel button is shown instead of remove */}
                {
                    edit ? (
                        <Button 
                            size='small' 
                            onClick={()=>{setEdit(false);reset()}} 
                            variant='text' 
                            color='inherit'
                            sx={{ textTransform: 'none', fontWeight: 600 }}
                        >
                            Cancel
                        </Button>
                    ) : (
                        <LoadingButton 
                            loading={status==='pending'} 
                            size='small' 
                            onClick={handleRemoveAddress} 
                            variant='text' 
                            color='error'
                            sx={{ textTransform: 'none', fontWeight: 600 }}
                        >
                            Remove
                        </LoadingButton>
                    )
                }
            </Stack>
        </Box>

    </Paper>
  )
}
