'use client'

import * as React from 'react';
import { Grid } from '@mui/material';
import PaymentStatus from '../../components/common/PaymentStatus';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';

export default function PaymentSuccess() {
  return (
    <>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <PaymentStatus text='Payment Success' buttonText='Go to home' icon={<CreditScoreOutlinedIcon color="success" style={{ width: '60px', height: '60px' }} />} />
      </Grid>
    </>
  );
}
