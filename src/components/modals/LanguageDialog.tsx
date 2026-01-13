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
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import LoaderComponent from "../common/LoaderComponent";
import { SharedService } from "@/services/shared.service";
import i18n from "@/i18n";
import { showToast } from "../common/toast";

interface LanguageObject {
    open: boolean;
    dialogData: any;
    onClose: () => void;
}

const LanguageDialog: React.FC<LanguageObject> = ({
    open,
    dialogData,
    onClose,
}) => {
    const sharedService = SharedService.prototype
    const [isLoading, setLoading] = useState(false);
    const [activeLang, setActiveLang] = useState(sharedService.userCustomization);
    
    const [submitted, setSubmitted] = useState(false);
    const languageList: any[] = [{ name: 'English', value: 'en' }, { name: 'French', value: 'fr' }, { name: 'Slovenian', value: 'sl' }]

    const changeLanguage = (lang: any) => {
        setActiveLang(lang)
    };

    useEffect(() => {
        setSubmitted(false)
        try {
            i18n?.changeLanguage(activeLang)
        } catch (error) {
            
        }
    }, [])

    const updateLanguage = () => {
        setLoading(true);
        setSubmitted(true)
        const data = {
            language: activeLang
        }
        sharedService.put('customization', data).then((data:any) => {
            i18n?.changeLanguage(activeLang);
            onClose()
            setSubmitted(false)
            window.location.reload();
        },
        (error:any)=>{
            setSubmitted(false)
            showToast(error.data?.message || error.data.error?.message, 'error')
        })
        setLoading(false);
    }

    if (isLoading) {
        return (
            <Dialog open={open} maxWidth="lg" fullWidth>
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
                        Select language
                    </Typography>
                    <IconButton className="p-0" onClick={onClose}>
                        <ClearIcon />
                    </IconButton>
                </Grid>
            </DialogTitle>
            <DialogContent className="pt-3 border-top border-bottom">
                {
                    languageList.map((item, index) => (
                        <Typography component={'div'} key={index} className={"p-2 border d-inline-flex rounded-3 test-center my-2 mr-3" + (activeLang === item.value ? ' active-lang' : '')} role="button" style={{ fontWeight:'500', marginRight: '10px' , background: (activeLang === item.value ? '#f0f0f0' : '#fff')}} onClick={() => changeLanguage(item.value)}>{item?.name}</Typography>
                    ))
                }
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
                    type="submit"
                    variant="contained"
                    onClick={updateLanguage}
                    disabled={submitted}
                    color="primary"
                    className="button-custom ms-3"
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default LanguageDialog;
