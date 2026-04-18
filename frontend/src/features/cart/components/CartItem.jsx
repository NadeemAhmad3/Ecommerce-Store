import { Button, IconButton, Paper, Stack, Typography, Box, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useDispatch } from 'react-redux';
import { deleteCartItemByIdAsync, updateCartItemByIdAsync } from '../CartSlice';
import { Link } from 'react-router-dom';

export const CartItem = ({ id, thumbnail, title, category, brand, price, quantity, stockQuantity, productId, isCheckout }) => {

    const dispatch = useDispatch();
    const theme = useTheme();
    const is900 = useMediaQuery(theme.breakpoints.down(900));
    const is552 = useMediaQuery(theme.breakpoints.down(552));
    const is480 = useMediaQuery(theme.breakpoints.down(480));

    const handleAddQty = () => {
        const update = { _id: id, quantity: quantity + 1 };
        dispatch(updateCartItemByIdAsync(update));
    };
    const handleRemoveQty = () => {
        if (quantity === 1) {
            dispatch(deleteCartItemByIdAsync(id));
        } else {
            const update = { _id: id, quantity: quantity - 1 };
            dispatch(updateCartItemByIdAsync(update));
        }
    };

    const handleProductRemove = () => {
        dispatch(deleteCartItemByIdAsync(id));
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
        ? stylishPlaceholders[(productId?.charCodeAt(productId.length - 1) || 0) % stylishPlaceholders.length] 
        : thumbnail;

    // Fake MRP calculations
    const charCode = productId?.charCodeAt(0) || 1;
    const originalPrice = Math.round(price * (1 + (charCode % 5) * 0.1 + 0.1));

    return (
        <Paper 
            elevation={0} 
            sx={{
                p: { xs: 2, sm: isCheckout ? 2 : 3 }, 
                mb: 2,
                borderRadius: '8px', 
                border: '1px solid #e0e0e0',
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
            }}
        >
            <Stack flexDirection={is552 && !isCheckout ? 'column' : 'row'} columnGap={isCheckout ? 2 : 4} rowGap={2}>
                
                {/* Image Section */}
                <Box 
                    component={Link} 
                    to={`/product-details/${productId}`}
                    sx={{ 
                        width: isCheckout ? 90 : (is552 ? '100%' : 160), 
                        height: isCheckout ? 90 : (is552 ? 200 : 160),
                        flexShrink: 0,
                        bgcolor: '#f8f9fa',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #f0f0f0'
                    }}
                >
                    <img 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'multiply' }} 
                        src={displayThumbnail} 
                        alt={title} 
                    />
                </Box>

                {/* Details Section */}
                <Stack flexGrow={1} justifyContent="space-between">
                    {/* Top Top Details Row */}
                    <Stack flexDirection={isCheckout ? "column" : "row"} justifyContent="space-between" alignItems="flex-start" mb={1} gap={isCheckout ? 1 : 0}>
                        <Box sx={{ pr: isCheckout ? 0 : 2, width: '100%' }}>
                            <Typography 
                                component={Link} 
                                to={`/product-details/${productId}`} 
                                sx={{ 
                                    textDecoration: "none", 
                                    color: '#0f1111', 
                                    '&:hover': { color: '#dc2626' },
                                    display: '-webkit-box',
                                    WebkitLineClamp: isCheckout ? 1 : 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                }} 
                                variant={isCheckout ? 'body2' : 'subtitle1'} 
                                fontWeight={700}
                                lineHeight={1.3}
                            >
                                {title}
                            </Typography>
                            {!isCheckout && (
                                <Typography variant='caption' sx={{ display: 'inline-block', mt: 0.5, color: '#757575', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    {brand}
                                </Typography>
                            )}
                        </Box>
                        
                        {/* Pricing */}
                        <Stack alignItems={isCheckout ? "flex-start" : "flex-end"} flexShrink={0} flexDirection={isCheckout ? "row" : "column"} columnGap={1} alignItems="baseline">
                            <Typography variant={isCheckout ? "subtitle2" : "h6"} fontWeight={800} color="#dc2626">
                                ${(price * quantity).toLocaleString()}
                            </Typography>
                            <Typography variant="caption" sx={{ textDecoration: 'line-through', color: '#9e9e9e' }}>
                                ${(originalPrice * quantity).toLocaleString()}
                            </Typography>
                        </Stack>
                    </Stack>

                    {!isCheckout && (
                        <Typography variant="body2" color="success.main" fontWeight={600} mb={2}>
                            In Stock & Ready to Ship
                        </Typography>
                    )}

                    {/* Bottom Action Row */}
                    <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mt={isCheckout ? 1 : 0}>
                        
                        {/* Quantity Controller */}
                        <Stack 
                            flexDirection="row" 
                            alignItems="center" 
                            sx={{ 
                                border: '1px solid #d5d9d9', 
                                borderRadius: '4px',
                                bgcolor: '#f0f2f2',
                                overflow: 'hidden'
                            }}
                        >
                            <IconButton 
                                onClick={handleRemoveQty} 
                                size="small" 
                                sx={{ borderRadius: 0, px: isCheckout ? 1 : 1.5, py: isCheckout ? 0.2 : 0.5, '&:hover': { bgcolor: '#e3e6e6' } }}
                            >
                                <RemoveIcon fontSize={isCheckout ? 'inherit' : 'small'} sx={{ color: '#0f1111' }}/>
                            </IconButton>
                            
                            <Box sx={{ px: isCheckout ? 1.5 : 2, py: 0.2, bgcolor: '#fff', borderLeft: '1px solid #d5d9d9', borderRight: '1px solid #d5d9d9', minWidth: isCheckout ? '30px' : '40px', textAlign: 'center' }}>
                                <Typography fontWeight={600} variant={isCheckout ? 'body2' : 'body1'}>{quantity}</Typography>
                            </Box>
                            
                            <IconButton 
                                onClick={handleAddQty} 
                                size="small" 
                                sx={{ borderRadius: 0, px: isCheckout ? 1 : 1.5, py: isCheckout ? 0.2 : 0.5, '&:hover': { bgcolor: '#e3e6e6' } }}
                            >
                                <AddIcon fontSize={isCheckout ? 'inherit' : 'small'} sx={{ color: '#0f1111' }}/>
                            </IconButton>
                        </Stack>

                        {/* Remove Action */}
                        <Button 
                            onClick={handleProductRemove} 
                            color="error" 
                            size="small"
                            startIcon={!isCheckout && <DeleteOutlineIcon />}
                            sx={{ textTransform: 'none', fontWeight: 600, '&:hover': { bgcolor: 'rgba(220, 38, 38, 0.08)' } }}
                        >
                            {isCheckout ? <DeleteOutlineIcon fontSize="small"/> : 'Remove'}
                        </Button>
                    </Stack>

                </Stack>
            </Stack>
        </Paper>
    );
};
