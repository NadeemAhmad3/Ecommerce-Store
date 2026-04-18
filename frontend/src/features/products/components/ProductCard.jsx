import { Box, Card, CardContent, Chip, IconButton, Stack, Typography, Rating, Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { useDispatch, useSelector } from 'react-redux';
import { selectWishlistItems } from '../../wishlist/WishlistSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { addToCartAsync, selectCartItems } from '../../cart/CartSlice';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

export const ProductCard = ({ id, title, price, thumbnail, brand, stockQuantity, handleAddRemoveFromWishlist, isWishlistCard, isAdminCard }) => {
    const navigate = useNavigate();
    const wishlistItems = useSelector(selectWishlistItems);
    const loggedInUser = useSelector(selectLoggedInUser);
    const cartItems = useSelector(selectCartItems);
    const dispatch = useDispatch();

    const isProductAlreadyinWishlist = wishlistItems.some((item) => item.product._id === id);
    const isProductAlreadyInCart = cartItems.some((item) => item.product._id === id);

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        if (loggedInUser && !isProductAlreadyInCart) {
            const data = { user: loggedInUser._id, product: id };
            dispatch(addToCartAsync(data));
        }
    };

    // Array of ultra-high-quality professional product images for an elegant look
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

    const isGarbageImage = thumbnail?.includes('dummyjson');
    const displayThumbnail = isGarbageImage 
        ? stylishPlaceholders[(id?.charCodeAt(id.length - 1) || 0) % stylishPlaceholders.length] 
        : thumbnail;

    // Generate stable dummy data for a realistic e-commerce feel
    const charCode = id?.charCodeAt(0) || 1;
    const dummyRating = 3.5 + (charCode % 15) / 10; // e.g., 4.2
    const dummyReviews = (charCode * 17) % 1500 + 45; // e.g., 845
    const originalPrice = Math.round(price * (1 + (charCode % 5) * 0.1 + 0.1)); // e.g., 20% higher fake MRP
    const discountPercent = Math.round((1 - price/originalPrice) * 100);

    return (
        <MotionCard
            elevation={0}
            onClick={() => navigate(`/product-details/${id}`)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ 
                y: -4, 
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)' 
            }}
            transition={{ duration: 0.2 }}
            sx={{
                width: '100%',
                maxWidth: 380, // Significantly increased card width for a bolder layout
                borderRadius: '6px', 
                cursor: 'pointer',
                bgcolor: '#fff',
                border: '1px solid #e0e0e0',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                mx: 'auto',
                height: { xs: 'auto', sm: 420 } // Fixed shorter height constraints instead of stretching
            }}
        >
            {/* Badges / Discount */}
            {discountPercent > 0 && (
                <Box sx={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}>
                    <Chip 
                        label={`-${discountPercent}%`} 
                        size="small" 
                        sx={{ 
                            bgcolor: '#dc2626', // High-impact red, matching navbar
                            color: 'white', 
                            fontWeight: '800', 
                            fontSize: '0.75rem',
                            borderRadius: '4px',
                            height: '24px',
                            boxShadow: '0 2px 8px rgba(220, 38, 38, 0.4)'
                        }} 
                    />
                </Box>
            )}

            {/* Wishlist Button */}
            {!isAdminCard && (
                <Box sx={{ position: 'absolute', top: 8, right: 8, zIndex: 2 }}>
                    <IconButton 
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            // simulate e.target.checked for the handlers
                            handleAddRemoveFromWishlist({ target: { checked: !isProductAlreadyinWishlist } }, id);
                        }}
                        sx={{ 
                            bgcolor: 'rgba(255, 255, 255, 0.95)', 
                            boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                            backdropFilter: 'blur(4px)',
                            '&:hover': { bgcolor: '#fff', transform: 'scale(1.05)' },
                            transition: 'all 0.2s'
                        }}
                    >
                        {isProductAlreadyinWishlist ? 
                            <Favorite sx={{ color: '#dc2626', fontSize: '1.2rem' }} /> : 
                            <FavoriteBorder sx={{ color: '#666', fontSize: '1.2rem' }} />
                        }
                    </IconButton>
                </Box>
            )}

            {/* Image Section */}
            <Box
                sx={{
                    width: '100%',
                    height: 220, // Height is perfect
                    p: 0, // Removed padding completely so the image spans edge to edge
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#fcfcfc', 
                    borderBottom: '1px solid #f0f0f0',
                    transition: 'all 0.3s',
                    overflow: 'hidden' // Keeps the zoom effect cleanly inside the box
                }}
            >
                <img
                    src={displayThumbnail}
                    alt={title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover', // Forces the image to completely fill the width flawlessly
                        transition: 'transform 0.4s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                />
            </Box>

            {/* Content Section */}
            <CardContent sx={{ p: 2, px: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Brand */}
                <Typography variant="caption" sx={{ color: '#757575', fontWeight: 600, textTransform: 'uppercase', mb: 0.2, letterSpacing: '0.5px' }}>
                    {brand}
                </Typography>

                {/* Title */}
                <Typography
                    variant="subtitle1"
                    sx={{
                        fontWeight: 700,
                        color: '#0f1111', 
                        lineHeight: 1.2,
                        mb: 0.5,
                        fontSize: '1rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap', // Reduced to 1 line for an ultra-compact card height
                        transition: 'color 0.2s',
                        '&:hover': { color: '#dc2626' } // Title turns red on hover
                    }}
                >
                    {title}
                </Typography>

                {/* Rating - using MUI's real Rating component */}
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 1 }}>
                    <Rating value={dummyRating} precision={0.1} size="small" readOnly sx={{ color: '#faaf00' }} />
                    <Typography variant="body2" sx={{ color: '#007185', fontWeight: 500, ml: 0.5 }}>
                        {dummyReviews} reviews
                    </Typography>
                </Stack>

                {/* Bottom Section: Price & Add to Cart */}
                <Box sx={{ mt: 'auto', pt: 1, borderTop: '1px dashed #f0f0f0' }}>
                    <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 0 }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#dc2626' }}>
                            ${price?.toLocaleString()}
                        </Typography>
                        {discountPercent > 0 && (
                            <Typography variant="body2" sx={{ color: '#757575', textDecoration: 'line-through', fontWeight: 500 }}>
                                ${originalPrice?.toLocaleString()}
                            </Typography>
                        )}
                    </Stack>
                    
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ color: '#2e7d32', mb: 1.5 }}>
                        <LocalShippingOutlinedIcon sx={{ fontSize: '1rem' }} />
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            Free Delivery
                        </Typography>
                    </Stack>

                    {!isWishlistCard && !isAdminCard && (
                        <Button
                            fullWidth
                            variant="contained"
                            disableElevation
                            onClick={handleAddToCart}
                            startIcon={isProductAlreadyInCart ? <CheckCircleOutlineIcon /> : <ShoppingCartOutlinedIcon />}
                            sx={{
                                bgcolor: isProductAlreadyInCart ? '#2e7d32' : '#dc2626', // matching primary red
                                color: '#fff',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                borderRadius: '4px',
                                py: '6px', // Reduced padding so button doesn't stretch card height
                                fontSize: '0.8rem',
                                boxShadow: isProductAlreadyInCart ? 'none' : '0 2px 8px rgba(220,38,38,0.3)',
                                '&:hover': {
                                    bgcolor: isProductAlreadyInCart ? '#1b5e20' : '#b91c1c',
                                    boxShadow: isProductAlreadyInCart ? 'none' : '0 4px 12px rgba(220,38,38,0.4)',
                                    transform: 'translateY(-1px)',
                                },
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {isProductAlreadyInCart ? 'Added to Cart' : 'Add to Cart'}
                        </Button>
                    )}
                </Box>
            </CardContent>
        </MotionCard>
    );
};
