'use client';

import React, { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Collapse, ListItemIcon, Typography } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { SharedService } from "@/services/shared.service";
import { isEqual } from "lodash";
import { useRouter, useSearchParams } from "next/navigation";
import './Sidebar.css';
import '../../app/theme.scss';
import { useTheme } from '@mui/material';

interface SidebarProps {
    isOpen: boolean;
    isDarkmode: boolean;
    onItemSelected: (item: any) => void;
    mainTables: any[];
    lookupTables: any[];
    virtualTables: any[];
    selectedTable: any;
    tabIndex: any;
    handleSidebarWidthChange: (expanded: boolean) => void;
    mainSidebarChange: (expanded1: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
    isOpen, 
    onItemSelected, 
    mainTables, 
    lookupTables, 
    virtualTables, 
    selectedTable, 
    tabIndex, 
    handleSidebarWidthChange, 
    mainSidebarChange,
    isDarkmode
}) => {
    let sharedService = SharedService.prototype;
    const userInfo = sharedService.userData;
    const router = useRouter();
    const searchParams = useSearchParams();
    const searchPage = searchParams?.get('page');
    const [expanded, setExpanded] = useState<string[]>([]);
    const [collapsed, setCollapsed] = useState(false);
    const [clickedItem, setClickedItem] = useState<string | null>(null);

    const handleItemClick = (item: any) => {
        onItemSelected(item);
        setClickedItem(item.display_name);
        router.push(`/settings/${item.name}`);
    };

    const mainSidebar = () => {
        setCollapsed(prevState => !prevState);
        mainSidebarChange(!collapsed);
    };

    useEffect(() => {
        mainSidebar();
        if (searchPage) {
            let childTables: any[] = sharedService.childrenTables || [];
            let objectsWithSameName: any[] = [...childTables, ...mainTables, ...lookupTables, ...virtualTables].filter((obj) => obj['name'] === searchPage);
            if (objectsWithSameName.length) {
                onItemSelected(objectsWithSameName[0]);
            }
        }
    }, [searchPage]);

    const handleExpand = (table: any) => {
        table.show_children = !table.show_children;
        if (table.show_children) {
            setExpanded([...expanded, table.name]);
        } else {
            setExpanded(expanded.filter(item => item !== table.name));
        }
    };

    const menuIcon = (menu: string, isActive: boolean) => {
        const drawerIconsLight: JSX.Element[] = [
            // HostDashboard
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M8.65966 17.3193H12.1235C15.5874 17.3193 17.3193 15.5874 17.3193 12.1235V8.65966C17.3193 5.1958 15.5874 3.46387 12.1235 3.46387H8.65966C5.1958 3.46387 3.46387 5.1958 3.46387 8.65966V12.1235C3.46387 15.5874 5.1958 17.3193 8.65966 17.3193Z" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M29.4429 17.3193H32.9067C36.3706 17.3193 38.1025 15.5874 38.1025 12.1235V8.65966C38.1025 5.1958 36.3706 3.46387 32.9067 3.46387H29.4429C25.979 3.46387 24.2471 5.1958 24.2471 8.65966V12.1235C24.2471 15.5874 25.979 17.3193 29.4429 17.3193Z" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M29.4429 38.1025H32.9067C36.3706 38.1025 38.1025 36.3706 38.1025 32.9067V29.4429C38.1025 25.979 36.3706 24.2471 32.9067 24.2471H29.4429C25.979 24.2471 24.2471 25.979 24.2471 29.4429V32.9067C24.2471 36.3706 25.979 38.1025 29.4429 38.1025Z" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M8.65966 38.1025H12.1235C15.5874 38.1025 17.3193 36.3706 17.3193 32.9067V29.4429C17.3193 25.979 15.5874 24.2471 12.1235 24.2471H8.65966C5.1958 24.2471 3.46387 25.979 3.46387 29.4429V32.9067C3.46387 36.3706 5.1958 38.1025 8.65966 38.1025Z" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Reports
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M3.5 38.5H38.5" stroke="#292D32" stroke-width="2.625" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M17.0625 7V38.5H24.9375V7C24.9375 5.075 24.15 3.5 21.7875 3.5H20.2125C17.85 3.5 17.0625 5.075 17.0625 7Z" stroke="#292D32" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M5.25 17.5V38.5H12.25V17.5C12.25 15.575 11.55 14 9.45 14H8.05C5.95 14 5.25 15.575 5.25 17.5Z" stroke="#292D32" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M29.75 26.25V38.5H36.75V26.25C36.75 24.325 36.05 22.75 33.95 22.75H32.55C30.45 22.75 29.75 24.325 29.75 26.25Z" stroke="#292D32" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Sessions
            <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M38.7674 31.7463C38.7674 32.3698 38.6288 33.0106 38.3344 33.6341C38.0399 34.2576 37.6589 34.8465 37.1567 35.4007C36.308 36.3359 35.3728 37.0114 34.3163 37.4444C33.2771 37.8774 32.1514 38.1025 30.939 38.1025C29.1725 38.1025 27.2846 37.6869 25.2929 36.8382C23.3012 35.9896 21.3095 34.8465 19.3351 33.409C17.3434 31.9542 15.4555 30.3435 13.6543 28.5596C11.8704 26.7584 10.2597 24.8706 8.82224 22.8961C7.40206 20.9217 6.25898 18.9473 5.42766 16.9903C4.59633 15.0159 4.18066 13.128 4.18066 11.3268C4.18066 10.1491 4.3885 9.02337 4.80416 7.98421C5.21982 6.92773 5.87796 5.95785 6.79588 5.09188C7.90432 4.00077 9.11667 3.46387 10.3983 3.46387C10.8832 3.46387 11.3682 3.56778 11.8012 3.77562C12.2515 3.98345 12.6498 4.29519 12.9616 4.7455L16.9796 10.4089C17.2914 10.8419 17.5165 11.2402 17.6724 11.6213C17.8283 11.985 17.9149 12.3487 17.9149 12.6777C17.9149 13.0934 17.7937 13.5091 17.5512 13.9074C17.326 14.3058 16.997 14.7214 16.5813 15.1371L15.265 16.5053C15.0745 16.6958 14.9879 16.921 14.9879 17.1981C14.9879 17.3366 15.0052 17.4579 15.0399 17.5964C15.0918 17.735 15.1438 17.8389 15.1784 17.9428C15.4902 18.5144 16.0271 19.2591 16.7891 20.1597C17.5685 21.0603 18.3998 21.9782 19.3004 22.8961C20.2357 23.8141 21.1363 24.6627 22.0542 25.4421C22.9548 26.2041 23.6995 26.7237 24.2884 27.0355C24.375 27.0701 24.4789 27.1221 24.6001 27.174C24.7387 27.226 24.8773 27.2433 25.0331 27.2433C25.3276 27.2433 25.5527 27.1394 25.7432 26.9489L27.0595 25.6499C27.4925 25.2169 27.9081 24.8879 28.3065 24.68C28.7048 24.4376 29.1032 24.3163 29.5362 24.3163C29.8652 24.3163 30.2116 24.3856 30.5926 24.5415C30.9737 24.6974 31.372 24.9225 31.805 25.2169L37.5377 29.287C37.988 29.5987 38.2997 29.9624 38.4902 30.3954C38.6634 30.8284 38.7674 31.2614 38.7674 31.7463Z" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" fill="none"/>
</svg>
,
            // SupportTickets
            <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M38.6777 17.3193V22.5151C38.6777 29.4429 35.2138 32.9067 28.2861 32.9067H27.4201C26.8833 32.9067 26.3637 33.1665 26.0346 33.5995L23.4367 37.0634C22.2936 38.5875 20.4231 38.5875 19.2801 37.0634L16.6822 33.5995C16.4051 33.2185 15.7642 32.9067 15.2966 32.9067H14.4307C7.50293 32.9067 4.03906 31.1748 4.03906 22.5151V13.8555C4.03906 6.92773 7.50293 3.46387 14.4307 3.46387H24.8223" stroke="#292D32" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M34.3479 12.1235C36.7392 12.1235 38.6777 10.185 38.6777 7.7937C38.6777 5.4024 36.7392 3.46387 34.3479 3.46387C31.9566 3.46387 30.0181 5.4024 30.0181 7.7937C30.0181 10.185 31.9566 12.1235 34.3479 12.1235Z" stroke="#292D32" stroke-width="2.5979" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M28.28 19.0513H28.2956" stroke="#292D32" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M21.3506 19.0513H21.3662" stroke="#292D32" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M14.4212 19.0513H14.4367" stroke="#292D32" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Settings
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M21.2168 25.979C24.0864 25.979 26.4126 23.6528 26.4126 20.7832C26.4126 17.9136 24.0864 15.5874 21.2168 15.5874C18.3472 15.5874 16.021 17.9136 16.021 20.7832C16.021 23.6528 18.3472 25.979 21.2168 25.979Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M3.89746 22.3074V19.2592C3.89746 17.458 5.3696 15.9686 7.18813 15.9686C10.3229 15.9686 11.6046 13.7517 10.0285 11.0326C9.1279 9.47381 9.6648 7.44745 11.2409 6.54685L14.2371 4.83223C15.6053 4.01822 17.3719 4.50317 18.1859 5.87139L18.3764 6.20046C19.9352 8.91959 22.4984 8.91959 24.0745 6.20046L24.265 5.87139C25.079 4.50317 26.8456 4.01822 28.2138 4.83223L31.21 6.54685C32.7861 7.44745 33.323 9.47381 32.4224 11.0326C30.8463 13.7517 32.128 15.9686 35.2628 15.9686C37.064 15.9686 38.5534 17.4407 38.5534 19.2592V22.3074C38.5534 24.1086 37.0813 25.5981 35.2628 25.5981C32.128 25.5981 30.8463 27.815 32.4224 30.5341C33.323 32.1102 32.7861 34.1192 31.21 35.0198L28.2138 36.7344C26.8456 37.5484 25.079 37.0635 24.265 35.6953L24.0745 35.3662C22.5157 32.6471 19.9525 32.6471 18.3764 35.3662L18.1859 35.6953C17.3719 37.0635 15.6053 37.5484 14.2371 36.7344L11.2409 35.0198C9.6648 34.1192 9.1279 32.0928 10.0285 30.5341C11.6046 27.815 10.3229 25.5981 7.18813 25.5981C5.3696 25.5981 3.89746 24.1086 3.89746 22.3074Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

        ];

        const drawerIconsDark: JSX.Element[] = [
            // HostDashboard
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.65966 17.3193H12.1235C15.5874 17.3193 17.3193 15.5874 17.3193 12.1235V8.65966C17.3193 5.1958 15.5874 3.46387 12.1235 3.46387H8.65966C5.1958 3.46387 3.46387 5.1958 3.46387 8.65966V12.1235C3.46387 15.5874 5.1958 17.3193 8.65966 17.3193Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M29.4429 17.3193H32.9067C36.3706 17.3193 38.1025 15.5874 38.1025 12.1235V8.65966C38.1025 5.1958 36.3706 3.46387 32.9067 3.46387H29.4429C25.979 3.46387 24.2471 5.1958 24.2471 8.65966V12.1235C24.2471 15.5874 25.979 17.3193 29.4429 17.3193Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M29.4429 38.1025H32.9067C36.3706 38.1025 38.1025 36.3706 38.1025 32.9067V29.4429C38.1025 25.979 36.3706 24.2471 32.9067 24.2471H29.4429C25.979 24.2471 24.2471 25.979 24.2471 29.4429V32.9067C24.2471 36.3706 25.979 38.1025 29.4429 38.1025Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M8.65966 38.1025H12.1235C15.5874 38.1025 17.3193 36.3706 17.3193 32.9067V29.4429C17.3193 25.979 15.5874 24.2471 12.1235 24.2471H8.65966C5.1958 24.2471 3.46387 25.979 3.46387 29.4429V32.9067C3.46387 36.3706 5.1958 38.1025 8.65966 38.1025Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Reports
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.5 38.5H38.5" stroke="#FFFFFF" stroke-width="2.625" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M17.0625 7V38.5H24.9375V7C24.9375 5.075 24.15 3.5 21.7875 3.5H20.2125C17.85 3.5 17.0625 5.075 17.0625 7Z" stroke="#FFFFFF" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M5.25 17.5V38.5H12.25V17.5C12.25 15.575 11.55 14 9.45 14H8.05C5.95 14 5.25 15.575 5.25 17.5Z" stroke="#FFFFFF" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M29.75 26.25V38.5H36.75V26.25C36.75 24.325 36.05 22.75 33.95 22.75H32.55C30.45 22.75 29.75 24.325 29.75 26.25Z" stroke="#FFFFFF" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Sessions
            <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M38.7674 31.7463C38.7674 32.3698 38.6288 33.0106 38.3344 33.6341C38.0399 34.2576 37.6589 34.8465 37.1567 35.4007C36.308 36.3359 35.3728 37.0114 34.3163 37.4444C33.2771 37.8774 32.1514 38.1025 30.939 38.1025C29.1725 38.1025 27.2846 37.6869 25.2929 36.8382C23.3012 35.9896 21.3095 34.8465 19.3351 33.409C17.3434 31.9542 15.4555 30.3435 13.6543 28.5596C11.8704 26.7584 10.2597 24.8706 8.82224 22.8961C7.40206 20.9217 6.25898 18.9473 5.42766 16.9903C4.59633 15.0159 4.18066 13.128 4.18066 11.3268C4.18066 10.1491 4.3885 9.02337 4.80416 7.98421C5.21982 6.92773 5.87796 5.95785 6.79588 5.09188C7.90432 4.00077 9.11667 3.46387 10.3983 3.46387C10.8832 3.46387 11.3682 3.56778 11.8012 3.77562C12.2515 3.98345 12.6498 4.29519 12.9616 4.7455L16.9796 10.4089C17.2914 10.8419 17.5165 11.2402 17.6724 11.6213C17.8283 11.985 17.9149 12.3487 17.9149 12.6777C17.9149 13.0934 17.7937 13.5091 17.5512 13.9074C17.326 14.3058 16.997 14.7214 16.5813 15.1371L15.265 16.5053C15.0745 16.6958 14.9879 16.921 14.9879 17.1981C14.9879 17.3366 15.0052 17.4579 15.0399 17.5964C15.0918 17.735 15.1438 17.8389 15.1784 17.9428C15.4902 18.5144 16.0271 19.2591 16.7891 20.1597C17.5685 21.0603 18.3998 21.9782 19.3004 22.8961C20.2357 23.8141 21.1363 24.6627 22.0542 25.4421C22.9548 26.2041 23.6995 26.7237 24.2884 27.0355C24.375 27.0701 24.4789 27.1221 24.6001 27.174C24.7387 27.226 24.8773 27.2433 25.0331 27.2433C25.3276 27.2433 25.5527 27.1394 25.7432 26.9489L27.0595 25.6499C27.4925 25.2169 27.9081 24.8879 28.3065 24.68C28.7048 24.4376 29.1032 24.3163 29.5362 24.3163C29.8652 24.3163 30.2116 24.3856 30.5926 24.5415C30.9737 24.6974 31.372 24.9225 31.805 25.2169L37.5377 29.287C37.988 29.5987 38.2997 29.9624 38.4902 30.3954C38.6634 30.8284 38.7674 31.2614 38.7674 31.7463Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" fill="none"/>
</svg>
,
            // SupportTickets
            <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M38.6777 17.3193V22.5151C38.6777 29.4429 35.2138 32.9067 28.2861 32.9067H27.4201C26.8833 32.9067 26.3637 33.1665 26.0346 33.5995L23.4367 37.0634C22.2936 38.5875 20.4231 38.5875 19.2801 37.0634L16.6822 33.5995C16.4051 33.2185 15.7642 32.9067 15.2966 32.9067H14.4307C7.50293 32.9067 4.03906 31.1748 4.03906 22.5151V13.8555C4.03906 6.92773 7.50293 3.46387 14.4307 3.46387H24.8223" stroke="#FFFFFF" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M34.3479 12.1235C36.7392 12.1235 38.6777 10.185 38.6777 7.7937C38.6777 5.4024 36.7392 3.46387 34.3479 3.46387C31.9566 3.46387 30.0181 5.4024 30.0181 7.7937C30.0181 10.185 31.9566 12.1235 34.3479 12.1235Z" stroke="#FFFFFF" stroke-width="2.5979" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M28.28 19.0513H28.2956" stroke="#FFFFFF" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M21.3506 19.0513H21.3662" stroke="#FFFFFF" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M14.4212 19.0513H14.4367" stroke="#FFFFFF" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>
,
            // Settings
            <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M21.2168 25.979C24.0864 25.979 26.4126 23.6528 26.4126 20.7832C26.4126 17.9136 24.0864 15.5874 21.2168 15.5874C18.3472 15.5874 16.021 17.9136 16.021 20.7832C16.021 23.6528 18.3472 25.979 21.2168 25.979Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path className={`svg-fill-color ${isActive ? 'active' : ''}`} d="M3.89746 22.3074V19.2592C3.89746 17.458 5.3696 15.9686 7.18813 15.9686C10.3229 15.9686 11.6046 13.7517 10.0285 11.0326C9.1279 9.47381 9.6648 7.44745 11.2409 6.54685L14.2371 4.83223C15.6053 4.01822 17.3719 4.50317 18.1859 5.87139L18.3764 6.20046C19.9352 8.91959 22.4984 8.91959 24.0745 6.20046L24.265 5.87139C25.079 4.50317 26.8456 4.01822 28.2138 4.83223L31.21 6.54685C32.7861 7.44745 33.323 9.47381 32.4224 11.0326C30.8463 13.7517 32.128 15.9686 35.2628 15.9686C37.064 15.9686 38.5534 17.4407 38.5534 19.2592V22.3074C38.5534 24.1086 37.0813 25.5981 35.2628 25.5981C32.128 25.5981 30.8463 27.815 32.4224 30.5341C33.323 32.1102 32.7861 34.1192 31.21 35.0198L28.2138 36.7344C26.8456 37.5484 25.079 37.0635 24.265 35.6953L24.0745 35.3662C22.5157 32.6471 19.9525 32.6471 18.3764 35.3662L18.1859 35.6953C17.3719 37.0635 15.6053 37.5484 14.2371 36.7344L11.2409 35.0198C9.6648 34.1192 9.1279 32.0928 10.0285 30.5341C11.6046 27.815 10.3229 25.5981 7.18813 25.5981C5.3696 25.5981 3.89746 24.1086 3.89746 22.3074Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

        ];

        const drawerIcons = isDarkmode ? drawerIconsDark : drawerIconsLight;

        const iconIndex = (() => {
            switch (menu) {
                case 'HostDashboard': return 0;
                case 'Reports': return 1;
                case 'Sessions': return 2;
                case 'SupportTickets': return 3;
                case 'Settings': return 4;
                default: return 0;
            }
        })();

        return drawerIcons[iconIndex];
    };

    return (
        <>
        <Typography component='div' className={`custom-ui-sidebar h-100 dark-sidebar ${collapsed ? 'collapsed' : 'expanded'} hidden-mobile ${isDarkmode ? 'dark-mode' : ''}`}>
            {isOpen && (
                <List style={{ width: "100%", marginTop: '30px', display: 'flex', flexDirection: 'column' }}>
                    {mainTables.map((table: any, index) => (
                        <List component="div" key={index} disablePadding>
                            <ListItem 
                                className={`button-text-color ${isEqual(table, selectedTable) ? 'bg-primary-n button-text-color' : ''} py-0 border-bottom listSidebar`} 
                                style={{ width: "100%" }} 
                                onClick={() => handleItemClick(table)} 
                                button
                            >
                                <ListItemIcon>{menuIcon(table.name, isEqual(table, selectedTable))}</ListItemIcon>
                                {!collapsed && (
                                    <ListItemText
                                        primary={
                                            <span className={`${isEqual(table, selectedTable) ? 'button-text-color' : 'text-color'}`} style={{ fontWeight: '500', paddingLeft: '9px', fontSize: '16px', color: 'var(--text-color)' }}>
                                                {table.display_name || table.name}
                                            </span>
                                        }
                                    />
                                )}
                                {table?.children?.length > 0 && !collapsed && (
                                    expanded.includes(table.name) ? 
                                        <ExpandLess onClick={(e) => { e.stopPropagation(); handleExpand(table); }} /> : 
                                        <ExpandMore onClick={(e) => { e.stopPropagation(); handleExpand(table); }} />
                                )}
                            </ListItem>
                            {!collapsed && table?.children?.length > 0 && (
                                <Collapse in={expanded.includes(table.name)} timeout="auto">
                                    <List component="div" disablePadding>
                                        {table.children.map((childTable: any, cIndex: number) => (
                                            <ListItem 
                                                className={`${isEqual(childTable, selectedTable) ? 'bg-primary-n text-light' : ''} py-0 border-bottom`} 
                                                key={cIndex} 
                                                style={{ width: "100%", paddingLeft: '32px' }} 
                                                onClick={() => handleItemClick(childTable)} 
                                                button
                                            >
                                                <ListItemIcon>{menuIcon(childTable.name, isEqual(childTable, selectedTable))}</ListItemIcon>
                                                <ListItemText 
                                                    primary={
                                                        <span className="button-text-color" style={{ fontWeight: '600' }}>
                                                            {childTable.display_name || childTable.name}
                                                        </span>
                                                    } 
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Collapse>
                            )}
                        </List>
                    ))}

                    {virtualTables.map((table: any, index) => (
                        <ListItem 
                            key={index}
                            className={`${isEqual(table, selectedTable) ? 'bg-primary-n text-light' : ''} py-0 border-bottom`} 
                            style={{ width: "100%" }} 
                            onClick={() => handleItemClick(table)} 
                            button
                        >
                            <ListItemIcon>{menuIcon(table.name, isEqual(table, selectedTable))}</ListItemIcon>
                            {!collapsed && (
                                <ListItemText 
                                    primary={
                                        <span style={{ fontWeight: '600' }}>
                                            {table.display_name || table.name}
                                        </span>
                                    } 
                                />
                            )}
                        </ListItem>
                    ))}

                    {lookupTables?.length > 0 && !(userInfo?.role === 'user' || userInfo?.role === 'User') && (
                        <ListItem 
                            className={`${clickedItem === 'Settings' ? 'bg-primary-n text-color' : ''} py-0 border-bottom listSidebar`} 
                            onClick={() => {
                                setClickedItem('Settings');
                                onItemSelected({ name: 'GroupSettings?type=account', display_name: 'Settings' });
                                router.push('GroupSettings?type=account');
                            }} 
                            button
                        > 
                            <ListItemIcon>{menuIcon('Settings', clickedItem === 'Settings')}</ListItemIcon>
                            {!collapsed && (
                                <ListItemText 
                                    primary={
                                        
                                        <span className={`${clickedItem === 'Settings' ? 'button-text-color' : 'text-color'}`} style={{ fontWeight: '500', paddingLeft: '9px', fontSize: '16px', color: 'var(--text-color)' }}>
                                            Settings
                                        </span>
                                    } 
                                />
                            )}
                        </ListItem>
                    )}
                </List>
            )}
            <div className="absolute bottom-0 left-[20px] mb-[40px] darkMode" onClick={mainSidebar}>
    <div className="icon-container">
        {/* Render the appropriate icon based on dark mode and collapse state */}
        {collapsed ? (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path className="svg-fill-color" d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke={isDarkmode ? "#FFFFFF" : "#292D32"} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path className="svg-fill-color" d="M13.26 15.53L9.74001 12L13.26 8.46997" stroke={isDarkmode ? "#FFFFFF" : "#292D32"} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
) : (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path className="svg-fill-color" d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke={isDarkmode ? "#FFFFFF" : "#292D32"} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path className="svg-fill-color" d="M10.74 15.53L14.26 12L10.74 8.46997" stroke={isDarkmode ? "#FFFFFF" : "#292D32"} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
)}
    </div>
</div>



        </Typography>

        {/* Mobile Sticky Menu */}
        <div className={`mobile-sticky-menu fixed bottom-0 left-0 right-0 dark-card rounded-t-xl p-3 flex justify-around`}>
            <div className="menu-item" onClick={() => handleItemClick({ name: 'HostDashboard' })}>
                {menuIcon('HostDashboard', isEqual({ name: 'HostDashboard' }, selectedTable))}
            </div>
            <div className="menu-item" onClick={() => handleItemClick({ name: 'Sessions' })}>
                {menuIcon('Sessions', isEqual({ name: 'Sessions' }, selectedTable))}
            </div>
            <div className="menu-item" onClick={() => handleItemClick({ name: 'SupportTickets' })}>
                {menuIcon('SupportTickets', isEqual({ name: 'SupportTickets' }, selectedTable))}
            </div>
            <div className="menu-item" onClick={() => handleItemClick({ name: 'Reports' })}>
                {menuIcon('Reports', isEqual({ name: 'Reports' }, selectedTable))}
            </div>
            
            <div className="menu-item" onClick={() => {
                handleItemClick({ name: 'GroupSettings?type=account', display_name: 'Settings' });
                setClickedItem('Settings');
            }}>
                {menuIcon('Settings', clickedItem === 'Settings' || selectedTable?.name === 'GroupSettings?type=account')}
            </div>
        </div>
        </>
    );
};

export default Sidebar;




