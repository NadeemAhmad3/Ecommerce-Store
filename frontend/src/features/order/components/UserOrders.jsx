import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getOrderByUserIdAsync, resetOrderFetchStatus, selectOrderFetchStatus, selectOrders } from '../OrderSlice'
import { selectLoggedInUser } from '../../auth/AuthSlice'
import { Button, IconButton, Paper, Stack, Typography, useMediaQuery, useTheme, Box, Divider, Chip } from '@mui/material'
import {Link} from 'react-router-dom'
import { addToCartAsync, resetCartItemAddStatus, selectCartItemAddStatus, selectCartItems } from '../../cart/CartSlice'
import Lottie from 'lottie-react'
import { loadingAnimation, noOrdersAnimation } from '../../../assets'
import { toast } from 'react-toastify'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {motion} from 'framer-motion'


export const UserOrders = () => {

    const dispatch=useDispatch()
    const loggedInUser=useSelector(selectLoggedInUser)
    const orders=useSelector(selectOrders)
    const cartItems=useSelector(selectCartItems)
    const orderFetchStatus=useSelector(selectOrderFetchStatus)

    const theme=useTheme()
    const is1200=useMediaQuery(theme.breakpoints.down("1200"))
    const is768=useMediaQuery(theme.breakpoints.down("768"))
    const is660=useMediaQuery(theme.breakpoints.down(660))
    const is480=useMediaQuery(theme.breakpoints.down("480"))

    const cartItemAddStatus=useSelector(selectCartItemAddStatus)
    
    useEffect(()=>{
        window.scrollTo({
            top:0,
            behavior:"instant"
        })
    },[])

    useEffect(()=>{
        dispatch(getOrderByUserIdAsync(loggedInUser?._id))
    },[dispatch])


    useEffect(()=>{

        if(cartItemAddStatus==='fulfilled'){
            toast.success("Product added to cart")
        }

        else if(cartItemAddStatus==='rejected'){
            toast.error('Error adding product to cart, please try again later')
        }
    },[cartItemAddStatus])

    useEffect(()=>{
        if(orderFetchStatus==='rejected'){
            toast.error("Error fetching orders, please try again later")
        }
    },[orderFetchStatus])

    useEffect(()=>{
        return ()=>{
            dispatch(resetOrderFetchStatus())
            dispatch(resetCartItemAddStatus())
        }
    },[])


    const handleAddToCart=(product)=>{
        const item={user:loggedInUser._id,product:product._id,quantity:1}
        dispatch(addToCartAsync(item))
    }

    const stylishPlaceholders = [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1610824352934-c10d87b700cc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80'
    ];

    const getDisplayImage = (thumbnail, productId) => {
        const isGarbageImage = thumbnail?.includes('dummyjson');
        return isGarbageImage 
            ? stylishPlaceholders[(productId?.charCodeAt(productId.length - 1) || 0) % stylishPlaceholders.length] 
            : thumbnail;
    };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
        {
            orderFetchStatus==='pending'?
            <Stack width={'100%'} height={'calc(100vh - 4rem)'} justifyContent={'center'} alignItems={'center'}>
                <Lottie animationData={loadingAnimation}/>
            </Stack>
            :
            <Box sx={{ width: '100%', maxWidth: '1000px', mx: 'auto', px: { xs: 2, md: 4 } }}>
                
                {/* heading and navigation */}
                <Stack flexDirection={'row'} columnGap={2} mb={4} alignItems="flex-start">
                    {
                        !is480 && <motion.div whileHover={{x:-5}} style={{ alignSelf: "flex-start", marginTop: '4px' }}>
                        <IconButton component={Link} to={"/"} sx={{ color: '#111' }}><ArrowBackIcon fontSize='large'/></IconButton>
                    </motion.div>
                    }
    

                    <Stack rowGap={1} >
                        <Typography variant='h4' fontWeight={800} sx={{ color: '#111' }}>Order history</Typography>
                        <Typography sx={{ wordWrap: "break-word" }} color={'text.secondary'}>Check the status of recent orders, manage returns, and discover similar products.</Typography>
                    </Stack>

                </Stack>

                {/* orders */}
                <Stack mt={3} rowGap={4}>

                        {/* orders mapping */}
                        {
                            orders && orders.map((order)=>(
                                <Paper 
                                    key={order._id}
                                    elevation={0} 
                                    sx={{ 
                                        borderRadius: '12px', 
                                        border: '1px solid #e0e0e0',
                                        overflow: 'hidden',
                                        bgcolor: '#fff',
                                        transition: 'box-shadow 0.2s',
                                        '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }
                                    }}
                                >
                                    {/* upper / Header bar */}
                                    <Box sx={{ bgcolor: '#f8f9fa', px: { xs: 2, sm: 3 }, py: 2, borderBottom: '1px solid #e0e0e0' }}>
                                        <Stack flexDirection={'row'} rowGap={'1rem'} justifyContent={'space-between'} flexWrap={'wrap'}>
                                            <Stack flexDirection={'row'} columnGap={{ xs: 3, md: 6 }} rowGap={'1rem'} flexWrap={'wrap'}>
                                                <Stack>
                                                    <Typography variant="overline" color={'text.secondary'} fontWeight={600} sx={{ letterSpacing: '0.5px' }}>ORDER PLACED</Typography>
                                                    <Typography fontWeight={600} color="#111">{new Date(order.createdAt).toDateString()}</Typography>
                                                </Stack>

                                                <Stack>
                                                    <Typography variant="overline" color={'text.secondary'} fontWeight={600} sx={{ letterSpacing: '0.5px' }}>TOTAL</Typography>
                                                    <Typography fontWeight={600} color="#dc2626">${order.total}</Typography>
                                                </Stack>
                                                
                                                <Stack>
                                                    <Typography variant="overline" color={'text.secondary'} fontWeight={600} sx={{ letterSpacing: '0.5px' }}>ITEMS</Typography>
                                                    <Typography fontWeight={600} color="#111">{order.item.length}</Typography>
                                                </Stack>
                                            </Stack>

                                            <Stack alignItems={{ xs: 'flex-start', sm: 'flex-end' }}>
                                                <Typography variant="overline" color={'text.secondary'} fontWeight={600} sx={{ letterSpacing: '0.5px' }}>ORDER #</Typography>
                                                <Typography fontWeight={600} color="#111">{order._id}</Typography>
                                                <Chip 
                                                    size="small" 
                                                    label={order.status} 
                                                    sx={{ 
                                                        mt: 0.5, 
                                                        fontWeight: 700, 
                                                        textTransform: 'uppercase',
                                                        bgcolor: order.status.toLowerCase() === 'delivered' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(25, 118, 210, 0.1)',
                                                        color: order.status.toLowerCase() === 'delivered' ? '#2e7d32' : '#1565c0' 
                                                    }} 
                                                />
                                            </Stack>
                                        </Stack>
                                    </Box>

                                    {/* middle / items */}
                                    <Stack rowGap={0} sx={{ p: { xs: 2, sm: 3 } }}>

                                        {
                                            order.item.map((product, index)=>(
                                                <React.Fragment key={product.product._id}>
                                                    <Stack flexDirection={'row'} rowGap={is768?'2rem':''} columnGap={3} flexWrap={is768?"wrap":"nowrap"} py={2}>
                                                        
                                                        {/* image */}
                                                        <Box 
                                                            component={Link} 
                                                            to={`/product-details/${product.product._id}`}
                                                            sx={{ 
                                                                width: is480 ? '100%' : 140, 
                                                                height: is480 ? 'auto' : 140,
                                                                flexShrink: 0,
                                                                bgcolor: '#f8f9fa',
                                                                borderRadius: '8px',
                                                                overflow: 'hidden',
                                                                border: '1px solid #f0f0f0',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center'
                                                            }}
                                                        >
                                                            <img 
                                                                style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply' }} 
                                                                src={getDisplayImage(product.product.thumbnail || product.product.images[0], product.product._id)} 
                                                                alt={product.product.title} 
                                                            />
                                                        </Box>

                                                        {/* content */}
                                                        <Stack rowGap={1} width={'100%'}>
                                                            <Stack flexDirection={'row'} justifyContent={'space-between'} alignItems="flex-start">
                                                                <Box sx={{ pr: 2 }}>
                                                                    <Typography 
                                                                        component={Link} 
                                                                        to={`/product-details/${product.product._id}`} 
                                                                        sx={{ 
                                                                            textDecoration: "none", 
                                                                            color: '#0f1111', 
                                                                            '&:hover': { color: '#dc2626' }
                                                                        }} 
                                                                        variant='subtitle1' 
                                                                        fontWeight={700}
                                                                        lineHeight={1.3}
                                                                    >
                                                                        {product.product.title}
                                                                    </Typography>
                                                                    <Typography variant='caption' sx={{ display: 'inline-block', mt: 0.5, color: '#757575', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                                                        {product.product.brand.name}
                                                                    </Typography>
                                                                </Box>
                                                                <Typography variant="h6" fontWeight={800} color="#dc2626">${product.product.price}</Typography>
                                                            </Stack>

                                                            <Typography color={'text.secondary'} variant="body2" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                                {product.product.description}
                                                            </Typography>
                                                            
                                                            <Typography color={'text.secondary'} fontSize={'.9rem'} fontWeight={500}>Qty: {product.quantity}</Typography>

                                                            <Stack mt="auto" alignSelf={is480?"flex-start":'flex-end'} flexDirection={'row'} columnGap={1.5} flexWrap="wrap" rowGap={1}>
                                                                <Button 
                                                                    size='small' 
                                                                    component={Link} 
                                                                    to={`/product-details/${product.product._id}`} 
                                                                    variant='outlined'
                                                                    sx={{ borderColor: '#e0e0e0', color: '#111', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#f8f9fa', borderColor: '#bdbdbd' } }}
                                                                >
                                                                    View Product
                                                                </Button>
                                                                {
                                                                    cartItems.some((cartItem)=>cartItem.product._id===product.product._id)?
                                                                    <Button  
                                                                        size='small' 
                                                                        variant='contained' 
                                                                        component={Link} 
                                                                        to={"/cart"}
                                                                        sx={{ bgcolor: '#111', color: '#fff', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#333' } }}
                                                                    >
                                                                        Already in Cart
                                                                    </Button>
                                                                    :<Button  
                                                                        size='small' 
                                                                        variant='contained' 
                                                                        onClick={()=>handleAddToCart(product.product)}
                                                                        sx={{ bgcolor: '#dc2626', color: '#fff', textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: '#b91c1c' } }}
                                                                    >
                                                                        Buy Again
                                                                    </Button>
                                                                }
                                                            </Stack>

                                                        </Stack>
                                                    </Stack>
                                                    
                                                    {/* Divider between items, but not after the last one */}
                                                    {index < order.item.length - 1 && <Divider />}
                                                </React.Fragment>
                                            ))
                                        }

                                    </Stack>
                                </Paper>
                            ))

                        }
                        
                        {/* no orders animation */}
                        {
                        !orders.length && orderFetchStatus !== 'pending' &&
                            <Stack mt={is480?'2rem':0} mb={'7rem'} alignSelf={'center'} rowGap={2}>

                                <Stack width={is660?"auto":'30rem'} height={is660?"auto":'30rem'}>
                                    <Lottie animationData={noOrdersAnimation}/>
                                </Stack>

                                <Typography textAlign={'center'} alignSelf={'center'} variant='h6' color="text.secondary">oh! Looks like you haven't been shopping lately</Typography>

                            </Stack>
                        }

                </Stack>
            
            </Box>
        
        }

    </Box>
  )
}
