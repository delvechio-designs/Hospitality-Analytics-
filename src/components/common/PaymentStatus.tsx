import React from 'react';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

interface PaymentStatusProps {
    text: any;
    buttonText: any;
    icon: any
}

const PaymentStatus: React.FC<PaymentStatusProps> = ({text, buttonText, icon}) => {
    const router:any=useRouter()
    return (
        <Box
            sx={{
                backgroundColor: '#8db5d8',
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "80vh", // Use minHeight instead of height for responsiveness
                padding: "20px", // Add padding to the Box
            }}
        >
            <Card sx={{ width: 736, height: 229 }}>
                <CardContent>
                    <div style={{ padding: '20px', height: '100%', display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                        {icon}
                        <Typography component={'div'} >
                            <div style={{ fontSize: '24px', fontWeight: '400', lineHeight: '32px', fontFamily: 'Poppins', letterSpacing: 'normal' }}>{text}</div>
                        </Typography>
                        <div>
                            <Button
                                className="button-custom"
                                type="submit"
                                fullWidth
                                onClick={() => router.push('/payment')}
                                variant="contained"
                            >
                                {buttonText}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PaymentStatus;
