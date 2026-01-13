"use client";
import React, { useEffect, useState } from "react";
import { SharedService } from "@/services/shared.service";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography
} from "@mui/material";
import LoaderComponent from "@/components/common/LoaderComponent";
import ProfileComponent from "@/components/common/Profile";
import UpdatePasswordComponent from "@/components/common/UpdatePassword"
import "./page.css";
import { useRouter } from "next/navigation";

export default function ConfigurationPage() {
  const [isLoading, setLoading] = useState(false);
  const [collapsed, setCollapsed] = useState(true);
  const [isDarkMode] = useState(true);
  const router = useRouter();

  const toggleSidebar = () => setCollapsed(!collapsed);

    /** Navigation Handler */
    const navigateTo = (path: string) => {
      router.push(path);
    };

  /** Collapsed/Expanded Toggle Icons */
  function CollapsedToggleIcon() {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 16 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sidebar-icon"
      >
        <path
          d="M6.125 13.75H9.875C13 13.75 14.25 12.5 14.25 9.375V5.625C14.25 2.5 13 1.25 9.875 1.25H6.125C3 1.25 1.75 2.5 1.75 5.625V9.375C1.75 12.5 3 13.75 6.125 13.75Z"
          stroke="var(--text-color)"
          strokeWidth="0.9375"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.21289 9.7062L9.41289 7.49995L7.21289 5.2937"
          stroke="var(--text-color)"
          strokeWidth="0.9375"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  function ExpandedToggleIcon() {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sidebar-icon"
      >
        <path
          d="M5.625 13.75H9.375C12.5 13.75 13.75 12.5 13.75 9.375V5.625C13.75 2.5 12.5 1.25 9.375 1.25H5.625C2.5 1.25 1.25 2.5 1.25 5.625V9.375C1.25 12.5 2.5 13.75 5.625 13.75Z"
          stroke="var(--text-color)"
          strokeWidth="0.9375"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.28789 9.7062L6.08789 7.49995L8.28789 5.2937"
          stroke="var(--text-color)"
          strokeWidth="0.9375"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }


  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh", backgroundColor: "var(--bgColor-header)", overflowX: "hidden", position: "relative" }}>
      {isLoading && <LoaderComponent />}

      {/* SIDEBAR (desktop) */}
      <div className={`hidden-mobile ${collapsed ? "collapsed" : "expanded"}`} style={{ backgroundColor: "var(--payment-card)", borderTopLeftRadius: "60px", borderRight: "2px solid var(--bgColor-header)", transition: "width 0.3s ease-in-out", width: collapsed ? "100px" : "310px", minHeight: "100vh", position: "relative", marginLeft: "auto", marginRight: "auto" }}>
        <List style={{ width: "100%", marginTop: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Dashboard */}
          <ListItem onClick={() => navigateTo("/settings/HostDashboard")} style={{ width: collapsed ? "80%" : "95%", borderRadius: "10px",marginBottom:"10px" }}>
            <ListItemIcon style={{ marginLeft: "10px" }}>
              <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.65966 17.3193H12.1235C15.5874 17.3193 17.3193 15.5874 17.3193 12.1235V8.65966C17.3193 5.1958 15.5874 3.46387 12.1235 3.46387H8.65966C5.1958 3.46387 3.46387 5.1958 3.46387 8.65966V12.1235C3.46387 15.5874 5.1958 17.3193 8.65966 17.3193Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.4429 17.3193H32.9067C36.3706 17.3193 38.1025 15.5874 38.1025 12.1235V8.65966C38.1025 5.1958 36.3706 3.46387 32.9067 3.46387H29.4429C25.979 3.46387 24.2471 5.1958 24.2471 8.65966V12.1235C24.2471 15.5874 25.979 17.3193 29.4429 17.3193Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.4429 38.1025H32.9067C36.3706 38.1025 38.1025 36.3706 38.1025 32.9067V29.4429C38.1025 25.979 36.3706 24.2471 32.9067 24.2471H29.4429C25.979 24.2471 24.2471 25.979 24.2471 29.4429V32.9067C24.2471 36.3706 25.979 38.1025 29.4429 38.1025Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M8.65966 38.1025H12.1235C15.5874 38.1025 17.3193 36.3706 17.3193 32.9067V29.4429C17.3193 25.979 15.5874 24.2471 12.1235 24.2471H8.65966C5.1958 24.2471 3.46387 25.979 3.46387 29.4429V32.9067C3.46387 36.3706 5.1958 38.1025 8.65966 38.1025Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
            </ListItemIcon>
            {!collapsed && <ListItemText primary={<span style={{ fontSize: "16px", color: "var(--text-color)", fontWeight: "600" }}>Dashboard</span>} />}
          </ListItem>
          {/* Sessions */}
          <ListItem onClick={() => navigateTo("/settings/Sessions")} style={{ width: collapsed ? "80%" : "95%", borderRadius: "10px",marginBottom:"10px" }}>
            <ListItemIcon style={{ marginLeft: "10px" }}>
              <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M38.7674 31.7463C38.7674 32.3698 38.6288 33.0106 38.3344 33.6341C38.0399 34.2576 37.6589 34.8465 37.1567 35.4007C36.308 36.3359 35.3728 37.0114 34.3163 37.4444C33.2771 37.8774 32.1514 38.1025 30.939 38.1025C29.1725 38.1025 27.2846 37.6869 25.2929 36.8382C23.3012 35.9896 21.3095 34.8465 19.3351 33.409C17.3434 31.9542 15.4555 30.3435 13.6543 28.5596C11.8704 26.7584 10.2597 24.8706 8.82224 22.8961C7.40206 20.9217 6.25898 18.9473 5.42766 16.9903C4.59633 15.0159 4.18066 13.128 4.18066 11.3268C4.18066 10.1491 4.3885 9.02337 4.80416 7.98421C5.21982 6.92773 5.87796 5.95785 6.79588 5.09188C7.90432 4.00077 9.11667 3.46387 10.3983 3.46387C10.8832 3.46387 11.3682 3.56778 11.8012 3.77562C12.2515 3.98345 12.6498 4.29519 12.9616 4.7455L16.9796 10.4089C17.2914 10.8419 17.5165 11.2402 17.6724 11.6213C17.8283 11.985 17.9149 12.3487 17.9149 12.6777C17.9149 13.0934 17.7937 13.5091 17.5512 13.9074C17.326 14.3058 16.997 14.7214 16.5813 15.1371L15.265 16.5053C15.0745 16.6958 14.9879 16.921 14.9879 17.1981C14.9879 17.3366 15.0052 17.4579 15.0399 17.5964C15.0918 17.735 15.1438 17.8389 15.1784 17.9428C15.4902 18.5144 16.0271 19.2591 16.7891 20.1597C17.5685 21.0603 18.3998 21.9782 19.3004 22.8961C20.2357 23.8141 21.1363 24.6627 22.0542 25.4421C22.9548 26.2041 23.6995 26.7237 24.2884 27.0355C24.375 27.0701 24.4789 27.1221 24.6001 27.174C24.7387 27.226 24.8773 27.2433 25.0331 27.2433C25.3276 27.2433 25.5527 27.1394 25.7432 26.9489L27.0595 25.6499C27.4925 25.2169 27.9081 24.8879 28.3065 24.68C28.7048 24.4376 29.1032 24.3163 29.5362 24.3163C29.8652 24.3163 30.2116 24.3856 30.5926 24.5415C30.9737 24.6974 31.372 24.9225 31.805 25.2169L37.5377 29.287C37.988 29.5987 38.2997 29.9624 38.4902 30.3954C38.6634 30.8284 38.7674 31.2614 38.7674 31.7463Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" fill="none" />
              </svg>
            </ListItemIcon>
            {!collapsed && <ListItemText primary={<span style={{ fontSize: "16px", color: "var(--text-color)", fontWeight: "600" }}>Sessions</span>} />}
          </ListItem>
          {/* Support Tickets */}
          <ListItem onClick={() => navigateTo("/settings/SupportTickets")} style={{ width: collapsed ? "80%" : "95%", borderRadius: "10px",marginBottom:"10px" }}>
            <ListItemIcon style={{ marginLeft: "10px" }}>
              <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M38.6777 17.3193V22.5151C38.6777 29.4429 35.2138 32.9067 28.2861 32.9067H27.4201C26.8833 32.9067 26.3637 33.1665 26.0346 33.5995L23.4367 37.0634C22.2936 38.5875 20.4231 38.5875 19.2801 37.0634L16.6822 33.5995C16.4051 33.2185 15.7642 32.9067 15.2966 32.9067H14.4307C7.50293 32.9067 4.03906 31.1748 4.03906 22.5151V13.8555C4.03906 6.92773 7.50293 3.46387 14.4307 3.46387H24.8223" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M34.3479 12.1235C36.7392 12.1235 38.6777 10.185 38.6777 7.7937C38.6777 5.4024 36.7392 3.46387 34.3479 3.46387C31.9566 3.46387 30.0181 5.4024 30.0181 7.7937C30.0181 10.185 31.9566 12.1235 34.3479 12.1235Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M28.28 19.0513H28.2956" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M21.3506 19.0513H21.3662" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M14.4212 19.0513H14.4367" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
            </ListItemIcon>
            {!collapsed && <ListItemText primary={<span style={{ fontSize: "16px", color: "var(--text-color)", fontWeight: "600" }}>Support Tickets</span>} />}
          </ListItem>
          {/* Reports */}
          <ListItem onClick={() => navigateTo("/settings/Reports")} style={{ width: collapsed ? "80%" : "95%", borderRadius: "10px",marginBottom:"10px" }}>
            <ListItemIcon style={{ marginLeft: "10px" }}>
              <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.5 38.5H38.5" stroke="var(--text-color)" stroke-width="2.625" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M17.0625 7V38.5H24.9375V7C24.9375 5.075 24.15 3.5 21.7875 3.5H20.2125C17.85 3.5 17.0625 5.075 17.0625 7Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M5.25 17.5V38.5H12.25V17.5C12.25 15.575 11.55 14 9.45 14H8.05C5.95 14 5.25 15.575 5.25 17.5Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.75 26.25V38.5H36.75V26.25C36.75 24.325 36.05 22.75 33.95 22.75H32.55C30.45 22.75 29.75 24.325 29.75 26.25Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
            </ListItemIcon>
            {!collapsed && <ListItemText primary={<span style={{ fontSize: "16px", color: "var(--text-color)", fontWeight: "600" }}>Reports</span>} />}
          </ListItem>
          {/* Settings */}
          <ListItem onClick={() => navigateTo("/settings/GroupSettings?type=account")} style={{ width: collapsed ? "80%" : "95%", borderRadius: "10px",marginBottom:"10px" }}>
            <ListItemIcon style={{ marginLeft: "10px" }}>
              <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.2168 25.979C24.0864 25.979 26.4126 23.6528 26.4126 20.7832C26.4126 17.9136 24.0864 15.5874 21.2168 15.5874C18.3472 15.5874 16.021 17.9136 16.021 20.7832C16.021 23.6528 18.3472 25.979 21.2168 25.979Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3.89746 22.3074V19.2592C3.89746 17.458 5.3696 15.9686 7.18813 15.9686C10.3229 15.9686 11.6046 13.7517 10.0285 11.0326C9.1279 9.47381 9.6648 7.44745 11.2409 6.54685L14.2371 4.83223C15.6053 4.01822 17.3719 4.50317 18.1859 5.87139L18.3764 6.20046C19.9352 8.91959 22.4984 8.91959 24.0745 6.20046L24.265 5.87139C25.079 4.50317 26.8456 4.01822 28.2138 4.83223L31.21 6.54685C32.7861 7.44745 33.323 9.47381 32.4224 11.0326C30.8463 13.7517 32.128 15.9686 35.2628 15.9686C37.064 15.9686 38.5534 17.4407 38.5534 19.2592V22.3074C38.5534 24.1086 37.0813 25.5981 35.2628 25.5981C32.128 25.5981 30.8463 27.815 32.4224 30.5341C33.323 32.1102 32.7861 34.1192 31.21 35.0198L28.2138 36.7344C26.8456 37.5484 25.079 37.0635 24.265 35.6953L24.0745 35.3662C22.5157 32.6471 19.9525 32.6471 18.3764 35.3662L18.1859 35.6953C17.3719 37.0635 15.6053 37.5484 14.2371 36.7344L11.2409 35.0198C9.6648 34.1192 9.1279 32.0928 10.0285 30.5341C11.6046 27.815 10.3229 25.5981 7.18813 25.5981C5.3696 25.5981 3.89746 24.1086 3.89746 22.3074Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </ListItemIcon>
            {!collapsed && <ListItemText primary={<span style={{ fontSize: "16px", color: "var(--text-color)", fontWeight: "600" }}>Settings</span>} />}
          </ListItem>

        </List>
        {/* Toggle Button */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: collapsed ? "20px" : "28px",
            cursor: "pointer"
          }}
          onClick={toggleSidebar}
        >
          {collapsed ? <CollapsedToggleIcon /> : <ExpandedToggleIcon />}
        </div>
      </div>

      {/* MAIN CONTENT */}
      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto mobile-round bg-[var(--payment-card)]" style={{paddingBottom: "100px"}}>
        <div style={{ backgroundColor: "var(--payment-card)", padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <ProfileComponent />
          <UpdatePasswordComponent />
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className="mobile-sticky-menu fixed bottom-0 left-0 right-0 dark-card rounded-t-xl p-3 flex justify-around">
        <div className="menu-item" onClick={() => navigateTo("/settings/HostDashboard")}>
        <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.65966 17.3193H12.1235C15.5874 17.3193 17.3193 15.5874 17.3193 12.1235V8.65966C17.3193 5.1958 15.5874 3.46387 12.1235 3.46387H8.65966C5.1958 3.46387 3.46387 5.1958 3.46387 8.65966V12.1235C3.46387 15.5874 5.1958 17.3193 8.65966 17.3193Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.4429 17.3193H32.9067C36.3706 17.3193 38.1025 15.5874 38.1025 12.1235V8.65966C38.1025 5.1958 36.3706 3.46387 32.9067 3.46387H29.4429C25.979 3.46387 24.2471 5.1958 24.2471 8.65966V12.1235C24.2471 15.5874 25.979 17.3193 29.4429 17.3193Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.4429 38.1025H32.9067C36.3706 38.1025 38.1025 36.3706 38.1025 32.9067V29.4429C38.1025 25.979 36.3706 24.2471 32.9067 24.2471H29.4429C25.979 24.2471 24.2471 25.979 24.2471 29.4429V32.9067C24.2471 36.3706 25.979 38.1025 29.4429 38.1025Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M8.65966 38.1025H12.1235C15.5874 38.1025 17.3193 36.3706 17.3193 32.9067V29.4429C17.3193 25.979 15.5874 24.2471 12.1235 24.2471H8.65966C5.1958 24.2471 3.46387 25.979 3.46387 29.4429V32.9067C3.46387 36.3706 5.1958 38.1025 8.65966 38.1025Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
        </div>
        <div className="menu-item" onClick={() => navigateTo("/settings/Sessions")}>
        <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M38.7674 31.7463C38.7674 32.3698 38.6288 33.0106 38.3344 33.6341C38.0399 34.2576 37.6589 34.8465 37.1567 35.4007C36.308 36.3359 35.3728 37.0114 34.3163 37.4444C33.2771 37.8774 32.1514 38.1025 30.939 38.1025C29.1725 38.1025 27.2846 37.6869 25.2929 36.8382C23.3012 35.9896 21.3095 34.8465 19.3351 33.409C17.3434 31.9542 15.4555 30.3435 13.6543 28.5596C11.8704 26.7584 10.2597 24.8706 8.82224 22.8961C7.40206 20.9217 6.25898 18.9473 5.42766 16.9903C4.59633 15.0159 4.18066 13.128 4.18066 11.3268C4.18066 10.1491 4.3885 9.02337 4.80416 7.98421C5.21982 6.92773 5.87796 5.95785 6.79588 5.09188C7.90432 4.00077 9.11667 3.46387 10.3983 3.46387C10.8832 3.46387 11.3682 3.56778 11.8012 3.77562C12.2515 3.98345 12.6498 4.29519 12.9616 4.7455L16.9796 10.4089C17.2914 10.8419 17.5165 11.2402 17.6724 11.6213C17.8283 11.985 17.9149 12.3487 17.9149 12.6777C17.9149 13.0934 17.7937 13.5091 17.5512 13.9074C17.326 14.3058 16.997 14.7214 16.5813 15.1371L15.265 16.5053C15.0745 16.6958 14.9879 16.921 14.9879 17.1981C14.9879 17.3366 15.0052 17.4579 15.0399 17.5964C15.0918 17.735 15.1438 17.8389 15.1784 17.9428C15.4902 18.5144 16.0271 19.2591 16.7891 20.1597C17.5685 21.0603 18.3998 21.9782 19.3004 22.8961C20.2357 23.8141 21.1363 24.6627 22.0542 25.4421C22.9548 26.2041 23.6995 26.7237 24.2884 27.0355C24.375 27.0701 24.4789 27.1221 24.6001 27.174C24.7387 27.226 24.8773 27.2433 25.0331 27.2433C25.3276 27.2433 25.5527 27.1394 25.7432 26.9489L27.0595 25.6499C27.4925 25.2169 27.9081 24.8879 28.3065 24.68C28.7048 24.4376 29.1032 24.3163 29.5362 24.3163C29.8652 24.3163 30.2116 24.3856 30.5926 24.5415C30.9737 24.6974 31.372 24.9225 31.805 25.2169L37.5377 29.287C37.988 29.5987 38.2997 29.9624 38.4902 30.3954C38.6634 30.8284 38.7674 31.2614 38.7674 31.7463Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" fill="none" />
              </svg>
        </div>
        <div className="menu-item" onClick={() => navigateTo("/settings/SupportTickets")}>
        <svg width="25" height="24" viewBox="0 0 43 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M38.6777 17.3193V22.5151C38.6777 29.4429 35.2138 32.9067 28.2861 32.9067H27.4201C26.8833 32.9067 26.3637 33.1665 26.0346 33.5995L23.4367 37.0634C22.2936 38.5875 20.4231 38.5875 19.2801 37.0634L16.6822 33.5995C16.4051 33.2185 15.7642 32.9067 15.2966 32.9067H14.4307C7.50293 32.9067 4.03906 31.1748 4.03906 22.5151V13.8555C4.03906 6.92773 7.50293 3.46387 14.4307 3.46387H24.8223" stroke="var(--text-color)" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M34.3479 12.1235C36.7392 12.1235 38.6777 10.185 38.6777 7.7937C38.6777 5.4024 36.7392 3.46387 34.3479 3.46387C31.9566 3.46387 30.0181 5.4024 30.0181 7.7937C30.0181 10.185 31.9566 12.1235 34.3479 12.1235Z" stroke="var(--text-color)" stroke-width="2.5979" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M28.28 19.0513H28.2956" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M21.3506 19.0513H21.3662" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M14.4212 19.0513H14.4367" stroke="var(--text-color)" stroke-width="3.46387" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
        </div>
        <div className="menu-item" onClick={() => navigateTo("/settings/Reports")}>
        <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.5 38.5H38.5" stroke="var(--text-color)" stroke-width="2.625" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M17.0625 7V38.5H24.9375V7C24.9375 5.075 24.15 3.5 21.7875 3.5H20.2125C17.85 3.5 17.0625 5.075 17.0625 7Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M5.25 17.5V38.5H12.25V17.5C12.25 15.575 11.55 14 9.45 14H8.05C5.95 14 5.25 15.575 5.25 17.5Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                <path d="M29.75 26.25V38.5H36.75V26.25C36.75 24.325 36.05 22.75 33.95 22.75H32.55C30.45 22.75 29.75 24.325 29.75 26.25Z" stroke="var(--text-color)" stroke-width="2.625" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              </svg>
        </div>
        <div className="menu-item" onClick={() => navigateTo("/settings/GroupSettings?type=account")}>
        <svg width="24" height="24" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.2168 25.979C24.0864 25.979 26.4126 23.6528 26.4126 20.7832C26.4126 17.9136 24.0864 15.5874 21.2168 15.5874C18.3472 15.5874 16.021 17.9136 16.021 20.7832C16.021 23.6528 18.3472 25.979 21.2168 25.979Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3.89746 22.3074V19.2592C3.89746 17.458 5.3696 15.9686 7.18813 15.9686C10.3229 15.9686 11.6046 13.7517 10.0285 11.0326C9.1279 9.47381 9.6648 7.44745 11.2409 6.54685L14.2371 4.83223C15.6053 4.01822 17.3719 4.50317 18.1859 5.87139L18.3764 6.20046C19.9352 8.91959 22.4984 8.91959 24.0745 6.20046L24.265 5.87139C25.079 4.50317 26.8456 4.01822 28.2138 4.83223L31.21 6.54685C32.7861 7.44745 33.323 9.47381 32.4224 11.0326C30.8463 13.7517 32.128 15.9686 35.2628 15.9686C37.064 15.9686 38.5534 17.4407 38.5534 19.2592V22.3074C38.5534 24.1086 37.0813 25.5981 35.2628 25.5981C32.128 25.5981 30.8463 27.815 32.4224 30.5341C33.323 32.1102 32.7861 34.1192 31.21 35.0198L28.2138 36.7344C26.8456 37.5484 25.079 37.0635 24.265 35.6953L24.0745 35.3662C22.5157 32.6471 19.9525 32.6471 18.3764 35.3662L18.1859 35.6953C17.3719 37.0635 15.6053 37.5484 14.2371 36.7344L11.2409 35.0198C9.6648 34.1192 9.1279 32.0928 10.0285 30.5341C11.6046 27.815 10.3229 25.5981 7.18813 25.5981C5.3696 25.5981 3.89746 24.1086 3.89746 22.3074Z" stroke="var(--text-color)" fill="none" stroke-width="2.5979" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
        </div>
      </div>
    </div>
  );
}
