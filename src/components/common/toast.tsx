'use client'
import React, { ReactNode, useState, Dispatch, SetStateAction } from 'react';
import Snackbar, { SnackbarOrigin } from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';

interface ToastState {
  open: boolean;
  message: string;
  severity: AlertProps['severity'];
  anchorOrigin?: SnackbarOrigin;
}

let toastState: ToastState = {
  open: false,
  message: '',
  severity: 'info',
  anchorOrigin: { vertical: 'top', horizontal: 'center' },
};

export const showToast = (
  message: string,
  severity: AlertProps['severity'] = 'info',
  anchorOrigin?: SnackbarOrigin
) => {
  toastState = {
    open: true,
    message,
    severity,
    anchorOrigin: anchorOrigin || { vertical: 'bottom', horizontal: 'right' },
  };
  // Force a re-render to show the toast
  toastRerender({});
};

let toastRerender: Dispatch<SetStateAction<{}>>;

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [, setRender] = useState({});
  toastRerender = setRender;
  const handleClose = () => {
    toastState.open = false;
    toastRerender({});
  };

  return (
    <React.Fragment>
      {children}
      <Snackbar
        open={toastState.open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={toastState.anchorOrigin}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={handleClose}
          severity={toastState.severity}
        >
          {toastState?.message}
        </MuiAlert>
      </Snackbar>
    </React.Fragment>
  );
};
