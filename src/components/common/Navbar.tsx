/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";
import { Menu, MenuItem } from "@mui/material";
import { SharedService } from "@/services/shared.service";
import ProfileDialog from "../modals/ProfileDialog";
import { CloudUpload } from "@mui/icons-material";
import * as FileSaver from 'file-saver';
import LanguageDialog from "../modals/LanguageDialog";
import logo from '../../assets/logo.svg';
import notifications from '../../assets/notifications.svg';
import user from '../../assets/blank.svg';
import Image from 'next/image';
import SearchIcon from '@mui/icons-material/Search';
import ToggleOffOutlinedIcon from '@mui/icons-material/ToggleOffOutlined';
import ToggleOnOutlinedIcon from '@mui/icons-material/ToggleOnOutlined';
import '../../app/theme.scss';
import '../../app/light_theme.scss';
import '../../app/dark_theme.scss';
import './Navbar.css';
import '../../app/globals.css';
import '../../app/custom_theme.scss';

interface NavbarProps {
    handleToggleSidebar?: () => void;
    settingsPage?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({
    handleToggleSidebar,
    settingsPage = false,
}) => {
    let sharedService = SharedService.prototype;
    const userInfo = sharedService.userData;
    const router = useRouter();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [dialogData, setDialogData] = useState<any>({});
    const [isOpen, setOpen] = useState(false);
    const [languageData, setLanguageData] = useState<any>({});
    const [isDarkMode, setIsDarkMode] = useState(false);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        sharedService.resetData();
        sharedService.applyThemeToDocument('', '');
        localStorage.clear();
        router.push("/login");
    };

    const closeConfirm = () => {
        setDialogOpen(false);
        setOpen(false);
    };

    useEffect(() => {
        const theme = localStorage.getItem('theme');
        if (theme === 'dark') {
            document.documentElement.classList.add('dark-theme');
            setIsDarkMode(true);
        } else {
            document.documentElement.classList.remove('dark-theme');
            setIsDarkMode(false);
        }
    }, []);

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
        setIsDarkMode(!isDarkMode);
    };

    const handleProfile = () => {
        let dialogObj: any = {
            title: `Profile Data`,
        };
        setDialogData(dialogObj);
        setDialogOpen(true);
        handleClose();
    };

    const handleLanguage = () => {
        let dialogObj: any = {
            title: `Language`,
        };
        setLanguageData(dialogObj);
        setOpen(true);
        handleClose();
    };

    const downloadCollection = () => {
        sharedService.getFile(`download/postman_collection`).then(
            (data) => {
                const file = data;
                const fileName = `postman_collection.json`;
                FileSaver.saveAs(file, fileName);
            },
            (error) => {
                console.error(error);
            }
        );
    };

    const redirectSwagger = () => {
        window.open(`${sharedService.apiUrl}/api-docs/`, '_blank');
    };

    return (
        <>
            <AppBar className="shadow-none " position="static" >
                <div className="row d-flex p-[10px] dark-sidebar-gray">
                    {/* Desktop Menu */}
                    <div className="desktop-menu">
                        <div className="d-flex col-xl-2 " style={{ paddingLeft: '30px' }}>
                            <Image src={logo} alt="Logo" onClick={() => router.push('/settings/HostDashboard')} className="cursor-pointer" />
                        </div>
                        <div className="col-xl-10 d-flex justify-content-between align-items-center p-0 responsive-header">
                            <div style={{ width: '35%' }} className="responsive-search flex-row">
                                <div className="d-flex align-items-center flex-row dark-sidebar1">

                                </div>
                            </div>
                            <div className="d-flex justify-content-around flex-row align-item-center" style={{ padding: '0px 20px 0 0px', gap: '40px' }}>
                                <div className="d-flex align-items-center flex-row" style={{ gap: '40px' }}>
                                    <Button color="inherit" onClick={toggleTheme}>
                                        {isDarkMode ? <ToggleOffOutlinedIcon /> : <ToggleOnOutlinedIcon />}
                                    </Button>
                                    {/*<button><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50" fill="none">
                                        <path className="svg-fill-fill" d="M24.6705 14.0794C22.6957 14.0794 20.8019 14.8639 19.4055 16.2603C18.0092 17.6566 17.2247 19.5505 17.2247 21.5252V27.3329L15.5767 29.8149C15.3792 30.1194 15.2671 30.4715 15.2523 30.8342C15.2375 31.1969 15.3204 31.557 15.4924 31.8766C15.6644 32.1963 15.9192 32.4638 16.2301 32.6513C16.5409 32.8387 16.8965 32.9392 17.2594 32.9421H32.0815C32.4469 32.9409 32.8051 32.8409 33.1182 32.6527C33.4314 32.4645 33.6878 32.1951 33.8602 31.873C34.0326 31.5509 34.1148 31.1882 34.0979 30.8233C34.0811 30.4584 33.9658 30.1047 33.7643 29.8L32.1163 27.3329V21.5252C32.1163 19.5505 31.3318 17.6566 29.9355 16.2603C28.5391 14.8639 26.6452 14.0794 24.6705 14.0794Z" />
                                        <path className="svg-fill-fill" d="M24.6704 35.9206C25.2857 35.92 25.8857 35.7287 26.3879 35.3731C26.8901 35.0175 27.2699 34.5152 27.4749 33.935H21.8658C22.0709 34.5152 22.4507 35.0175 22.9528 35.3731C23.4551 35.7287 24.0551 35.92 24.6704 35.9206Z" fill="#2B3E50" />
                                        <rect x="28.9169" y="6.27914" width="13.6056" height="13.6152" rx="6.80281" fill="white" />
                                        <rect x="28.9169" y="6.27914" width="13.6056" height="13.6152" rx="6.80281" stroke="#2E746E" stroke-width="3.40379" />
                                        <rect x="32.3179" y="11.3847" width="4.25235" height="4.25474" rx="2.12618" fill="white" />
                                        <rect x="32.3179" y="11.3847" width="4.25235" height="4.25474" rx="2.12618" fill="white" />
                                    </svg></button>*/}
                                </div>
                                <div className="d-flex gap-3 align-items-center w-100 flex-row" style={{ borderLeft: '1px solid white', padding: '0 0 0 0' }}>
                                    <div>
                                        {
                                            userInfo?.user?.is_admin &&
                                            <>
                                                <Button color='inherit' variant={'contained'} className="bg-light text-dark ms-3" onClick={downloadCollection} startIcon={<CloudUpload />}>
                                                    Postman
                                                </Button>
                                                <Button color='inherit' variant={'contained'} className="bg-info text-dark ms-3" onClick={redirectSwagger}>
                                                    Swagger
                                                </Button>
                                            </>
                                        }
                                        <Button
                                            id="basic-button"
                                            aria-controls={open ? "basic-menu" : undefined}
                                            aria-haspopup="true"
                                            aria-expanded={open ? "true" : undefined}
                                            onClick={handleClick}
                                            onMouseOver={handleClick}
                                            className="menuButton text-capitalize ms-3"
                                        >
                                            {(userInfo?.name ? userInfo?.name[0] : 'P')}
                                        </Button>
                                        <Menu
                                            id="basic-menu"
                                            anchorEl={anchorEl}
                                            open={Boolean(anchorEl)}
                                            onClose={handleClose}
                                            className="primary-color font-p-small desktop-menu"
                                            MenuListProps={{
                                                "aria-labelledby": "basic-button",
                                            }}
                                        >
                                            {
                                                sharedService.showSubscription && sharedService.paymentStatus && !(userInfo?.role == 'user' || userInfo?.role == 'User') && !userInfo?.user?.is_admin &&
                                                <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                                    handleClose()
                                                    router.push("/payment")
                                                }}><span className="font-p-small alternate-text-color">Subscribe</span></MenuItem>
                                            }
                                            {
                                                sharedService.tenantTable && !userInfo?.user?.is_admin &&
                                                <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                                    handleClose()
                                                    router.push("/profile")
                                                }}><span className="font-p-small alternate-text-color">Profile</span></MenuItem>
                                            }
                                            {
                                                !(userInfo?.role == 'user' || userInfo?.role == 'User') && !userInfo?.user?.is_admin &&
                                                <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                                    handleClose()
                                                    router.push("/configuration")
                                                }}><span className="font-p-small alternate-text-color">Configuration</span></MenuItem>
                                            }
                                            {
                                                !userInfo?.user?.is_admin &&
                                                <MenuItem className="alternate-text-color font-p-small" onClick={handleLanguage}><span className="font-p-small alternate-text-color">Language</span></MenuItem>
                                            }
                                            <MenuItem className="alternate-text-color font-p-small" onClick={handleLogout}><span className="font-p-small alternate-text-color">Logout</span></MenuItem>
                                        </Menu>
                                    </div>
                                    <div className="d-flex flex-col w-100">
                                        <span className="green-color font-p-large" style={{ fontWeight: '700' }}>{localStorage.getItem("name")}</span>
                                        <span className="green-color font-p-small" >{localStorage.getItem("role")}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Mobile Menu */}
                    <div className="mobile-nav">
                        {/* Row 1 */}
                        <div className="mobile-row-1">
                            <div className="logo-container">
                                <Image src={logo} alt="Logo" />
                            </div>
                            <div className="user-info-container">
                                <Button color="inherit" onClick={toggleTheme}>
                                    {isDarkMode ? <ToggleOffOutlinedIcon /> : <ToggleOnOutlinedIcon />}
                                </Button>
                                <button><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50" fill="none">
                                    <path className="svg-fill-fill" d="M24.6705 14.0794C22.6957 14.0794 20.8019 14.8639 19.4055 16.2603C18.0092 17.6566 17.2247 19.5505 17.2247 21.5252V27.3329L15.5767 29.8149C15.3792 30.1194 15.2671 30.4715 15.2523 30.8342C15.2375 31.1969 15.3204 31.557 15.4924 31.8766C15.6644 32.1963 15.9192 32.4638 16.2301 32.6513C16.5409 32.8387 16.8965 32.9392 17.2594 32.9421H32.0815C32.4469 32.9409 32.8051 32.8409 33.1182 32.6527C33.4314 32.4645 33.6878 32.1951 33.8602 31.873C34.0326 31.5509 34.1148 31.1882 34.0979 30.8233C34.0811 30.4584 33.9658 30.1047 33.7643 29.8L32.1163 27.3329V21.5252C32.1163 19.5505 31.3318 17.6566 29.9355 16.2603C28.5391 14.8639 26.6452 14.0794 24.6705 14.0794Z" />
                                    <path className="svg-fill-fill" d="M24.6704 35.9206C25.2857 35.92 25.8857 35.7287 26.3879 35.3731C26.8901 35.0175 27.2699 34.5152 27.4749 33.935H21.8658C22.0709 34.5152 22.4507 35.0175 22.9528 35.3731C23.4551 35.7287 24.0551 35.92 24.6704 35.9206Z" fill="#2B3E50" />
                                    <rect x="28.9169" y="6.27914" width="13.6056" height="13.6152" rx="6.80281" fill="white" />
                                    <rect x="28.9169" y="6.27914" width="13.6056" height="13.6152" rx="6.80281" stroke="#2E746E" stroke-width="3.40379" />
                                    <rect x="32.3179" y="11.3847" width="4.25235" height="4.25474" rx="2.12618" fill="white" />
                                    <rect x="32.3179" y="11.3847" width="4.25235" height="4.25474" rx="2.12618" fill="white" />
                                </svg></button>
                                <Button
                                    id="basic-button-mobile"
                                    aria-controls={open ? "basic-menu-mobile" : undefined}
                                    aria-haspopup="true"
                                    aria-expanded={open ? "true" : undefined}
                                    onClick={handleClick}
                                    className="menuButton text-capitalize ms-3 mobile-rounded text-color"
                                >
                                    {(userInfo?.name ? userInfo?.name[0] : 'P')}
                                </Button>
                                <Menu
                                    id="basic-menu-mobile"
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl)}
                                    onClose={handleClose}
                                    className="primary-color font-p-small mobile-nav"
                                    MenuListProps={{
                                        "aria-labelledby": "basic-button-mobile",
                                    }}
                                >
                                    {/* Add user's name and role in the mobile dropdown */}
                                    <MenuItem className="flex flex-col" disabled>
                                        <p className="font-p-large alternate-text-color">{localStorage.getItem("name")}</p>
                                        <p className="font-p-small alternate-text-color">{localStorage.getItem("role")}</p>
                                    </MenuItem>


                                    {
                                        sharedService.showSubscription && sharedService.paymentStatus && !(userInfo?.role == 'user' || userInfo?.role == 'User') && !userInfo?.user?.is_admin &&
                                        <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                            handleClose()
                                            router.push("/payment")
                                        }}><span className="font-p-small alternate-text-color">Subscribe</span></MenuItem>
                                    }
                                    {
                                        sharedService.tenantTable && !userInfo?.user?.is_admin &&
                                        <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                            handleClose()
                                            router.push("/profile")
                                        }}><span className="font-p-small alternate-text-color">Profile</span></MenuItem>
                                    }
                                    {
                                        !(userInfo?.role == 'user' || userInfo?.role == 'User') && !userInfo?.user?.is_admin &&
                                        <MenuItem className="alternate-text-color font-p-small" onClick={() => {
                                            handleClose()
                                            router.push("/configuration")
                                        }}><span className="font-p-small alternate-text-color">Configuration</span></MenuItem>
                                    }
                                    {
                                        !userInfo?.user?.is_admin &&
                                        <MenuItem className="alternate-text-color font-p-small" onClick={handleLanguage}><span className="font-p-small alternate-text-color">Language</span></MenuItem>
                                    }
                                    <MenuItem className="alternate-text-color font-p-small" onClick={handleLogout}><span className="font-p-small alternate-text-color">Logout</span></MenuItem>
                                </Menu>
                            </div>
                        </div>
                        {/* Row 2 */}
                        <div className="mobile-row-2">
                            <div className="d-flex align-items-center flex-row dark-sidebar1">

                            </div>
                        </div>
                    </div>
                </div>
            </AppBar>

            <ProfileDialog open={isDialogOpen} dialogData={dialogData} onClose={closeConfirm} />
            <LanguageDialog open={isOpen} dialogData={languageData} onClose={closeConfirm} />
        </>
    );
};

export default Navbar;
