"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  IconButton,
  Typography,
  TextField,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { SharedService } from "@/services/shared.service";
import * as _ from 'lodash';
import LoaderComponent from "../common/LoaderComponent";
import { showToast } from '@/components/common/toast';

interface EditTrialObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
  onEditTrial: () => void;
}

const EditTrialDays: React.FC<EditTrialObject> = ({
  open,
  dialogData,
  onClose,
  onEditTrial,
}) => {
  const sharedService=SharedService.prototype
  const [isLoading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false)
  const [trialDays,setTrialDays] = useState<any>('')
  useEffect(() => {
    // Reset form data when the dialog is opened
    setLoading(false);
    if(dialogData && open){
      setSubmitted(false)
      setTrialDays(dialogData.data.trial_days_left || '')
    }
  }, [dialogData]);


  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSubmitted(true)
    let formData={
      trial_days_left:Number(trialDays),
      uuid:(dialogData.data['id'] || dialogData.data['ID'])
    }
    sharedService.put(`client/info`,formData).then(
      (res:any)=>{
        setSubmitted(false)
        onEditTrial()
      },
      (error:any)=>{
        setSubmitted(false)
        showToast(error.data?.message || error.data.error?.message, 'error')
      }
    )
  };

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setTrialDays(e.target.value)
  }

  if (isLoading){
    return (
      <Dialog open={open} maxWidth="md" fullWidth>
        <div className="p-4">
          <LoaderComponent />
        </div>
      </Dialog>
    );
  }
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography component={'h5'} variant={'h6'} className="mb-0">
            {dialogData?.title || "Confirm"}
          </Typography>
          <IconButton className="p-0" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Grid>
      </DialogTitle>
      <DialogContent className="p-4 py-5 border-top border-bottom">
        <div className="row">
          <div className="col-12">
          <TextField
            label={'Trial days left'}
            variant="outlined"
            fullWidth
            autoComplete="off"
            required={true}
            name={'trial_days_left'}
            value={trialDays}
            type="number"
            onChange={handleChange}
          />
          </div>
        </div>
      </DialogContent>
      <DialogActions className="p-3 px-4">
        <Button
          variant="contained"
          onClick={onClose}
          color="inherit"
          className="button-custom"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          color={'primary'}
          disabled={submitted}
          className="button-custom ms-3"
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditTrialDays;
