'use client'

import * as React from 'react';
import { Grid } from '@mui/material';
import PaymentStatus from '../../components/common/PaymentStatus';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';

export default function PaymentSuccess() {
  return (
    <>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <PaymentStatus text='Payment Failed' buttonText='Try again' icon={<ReportProblemOutlinedIcon style={{ width: '60px', height: '60px', color: '#DC3545' }} />} />
      </Grid>
    </>
  );
}
