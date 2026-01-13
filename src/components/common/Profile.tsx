"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Typography,
  TextField,
  Button,
  IconButton,
  Box,
  FormGroup,
  FormControlLabel,
  Checkbox
} from "@mui/material";
import { AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material";
import "../../app/theme.scss";
import "../../app/globals.scss";
import "../../app/custom_theme.scss";
import "../../app/settings/GroupSettings/AccountSettings.css";
import globalAxiosInterceptor from '@/interceptors/globalAxiosInterceptor';
import { toast } from "react-toastify";

interface Shift {
  startTime: string;
  endTime: string;
}

interface Schedule {
  day: string;
  shifts: Shift[];
}
interface Venue {
  venueId: string;
  name?: string;
  roles: string[];
}

interface Account {
  name: string;
  profile: string;
  venues: Venue[]
}

interface UserProfile {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  preferredContact: "text" | "email" | "both";
  schedule: Schedule[];
  isPrimaryContact: boolean;
  profilePicture: string;
  accounts: Account[]
}

const ProfileComponent: React.FC = () => {
  const [editMode, setEditMode] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [venus, setVenues] = useState<any | null>(null);

  // Reference for hidden file input
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const convertBackendSchedules = (schedules: any) => {
    const convertedSchedules: Schedule[] = [
      { day: "Monday", shifts: [] },
      { day: "Tuesday", shifts: [] },
      { day: "Wednesday", shifts: [] },
      { day: "Thursday", shifts: [] },
      { day: "Friday", shifts: [] },
      { day: "Saturday", shifts: [] },
      { day: "Sunday", shifts: [] },
    ];

    schedules.forEach((schedule: any) => {
      const { dayOfWeek, startTime, endTime } = schedule;
      const dayIndex = dayOfWeek - 1; // Convert to 0-based index
      if (convertedSchedules[dayIndex]) {
        convertedSchedules[dayIndex].shifts.push({ startTime, endTime });
      }
    });
    return convertedSchedules;
  }

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const accountId = localStorage.getItem("accountId");

        if (!accountId) {
          console.error('Account ID is missing');
          return;
        }

        console.log('Fetching profiles...');
        const response = await globalAxiosInterceptor.get(`/me`);

        console.log("AAAA", response.data.result)
        let { userId: id, firstname, lastname, email, phone, preferredContact, schedule, accounts } = response.data.result;

        let venues: any = []
        for (let account of accounts) {
          const venuesResponse = await globalAxiosInterceptor.get(`/admin/accounts/${account.accountId}/venues`);
          const v = venuesResponse.data.venues;
          console.log({ v }, "venuesResponse.data")
          venues = [...venues, ...v]
        }
        setVenues(venues)
        accounts = accounts.map((acc: any) => {
          acc.venues = acc.venues.map((v: any) => {
            const _venue = venues.find((_v: any) => _v.id === v.venueId);
            if (_venue) {
              v.name = _venue;
            }
            return v;
          })
          return acc;
        })

        console.log({ accounts }, "CCC")

        setUserProfile({
          id,
          firstname,
          lastname,
          email,
          phone: phone || '',
          preferredContact,
          schedule: convertBackendSchedules(schedule),
          isPrimaryContact: true,
          profilePicture: "",
          accounts
        });


        // Access the venues array from the response
        //if (response.data && Array.isArray(response.data.result)) {
        //setUserProfile(response.data.result);
        //}
      } catch (e) {
        console.log(e)
      }
    }
    fetchProfiles()
  }, [])



  let convertDayToNumber = {
    Monday: "1",
    Tuesday: "2",
    Wednesday: "3",
    Thursday: "4",
    Friday: "5",
    Saturday: "6",
    Sunday: "7"
  };

  const convertScheduleToDatabaseFormat = (profile: any) => {
    return profile.schedule.flatMap((day: any) =>
      day.shifts.map((shift: any) => ({
        userId: profile.id,
        accountId: "",
        venueId: "",
        dayOfWeek: convertDayToNumber[day.day as keyof typeof convertDayToNumber],
        startTime: shift.startTime as string,
        endTime: shift.endTime as string,
      })))
  }

  const saveProfile = (profile: UserProfile) => {
    //localStorage.setItem("userProfile", JSON.stringify(profile));
    const sendUserProfileToBackend = async (profile: UserProfile) => {
      try {
        const accountId = localStorage.getItem("accountId");

        if (!accountId) {
          console.error('Account ID is missing');
          return;
        }

        console.log({ profile })
        let newProfile = { ...profile };
        if (newProfile.schedule) {
          newProfile.schedule = convertScheduleToDatabaseFormat(newProfile)
          console.log("profile.schedule", newProfile.schedule)
        }

        const response = await globalAxiosInterceptor.put(`/admin/users/${newProfile.id}`, newProfile);
        console.log('Profile successfully sent to backend:', response.data);
        if (response.data) {
          const { message } = response.data;
          toast.success(message);
        }
      } catch (error) {
        console.error('Error sending profile to backend:', error);
        toast.error('Failed to send profile to backend');
      }
    };
    sendUserProfileToBackend(profile);
  };

  const handleProfilePictureChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newProfile = {
        ...userProfile!,
        profilePicture: URL.createObjectURL(file),
      };
      setUserProfile(newProfile);
      saveProfile(newProfile);
    }
  };

  const handleChangePictureClick = () => {
    fileInputRef.current?.click();
  };

  const handleFieldChange = (field: keyof UserProfile, value: any) => {
    const newProfile = { ...userProfile!, [field]: value };
    setUserProfile(newProfile);
  };

  const handleShiftChange = (
    day: string,
    index: number,
    field: "startTime" | "endTime",
    value: string
  ) => {
    const newProfile = {
      ...userProfile!,
      schedule: userProfile!.schedule.map((d) =>
        d.day === day
          ? {
            ...d,
            shifts: d.shifts.map((shift, i) =>
              i === index ? { ...shift, [field]: value } : shift
            ),
          }
          : d
      ),
    };
    setUserProfile(newProfile);
  };

  const addShift = (day: string) => {
    const newProfile = {
      ...userProfile!,
      schedule: userProfile!.schedule.map((d) =>
        d.day === day
          ? { ...d, shifts: [...d.shifts, { startTime: "", endTime: "" }] }
          : d
      ),
    };
    setUserProfile(newProfile);
  };

  const removeShift = (day: string, index: number) => {
    const newProfile = {
      ...userProfile!,
      schedule: userProfile!.schedule.map((d) =>
        d.day === day
          ? { ...d, shifts: d.shifts.filter((_, i) => i !== index) }
          : d
      ),
    };
    setUserProfile(newProfile);
  };

  const handleSaveChanges = () => {
    if (userProfile) {
      saveProfile(userProfile);
      setEditMode(false);
    }
  };

  /**
   * Ensures at least one notification method is always checked.
   * If the user tries to uncheck the *only* checked box, we revert it.
   */
  const [notificationWarning, setNotificationWarning] = useState(false);

  const handlePreferredContactChange = (type: "text" | "email", checked: boolean) => {
    if (!userProfile) return;

    let newPreferredContact: "text" | "email" | "both" = userProfile.preferredContact;

    if (checked) {
      if (userProfile.preferredContact === "both") return;
      if (userProfile.preferredContact !== type) {
        newPreferredContact = "both";
      }
    } else {
      if (userProfile.preferredContact === "both") {
        newPreferredContact = type === "text" ? "email" : "text";
      } else {
        // If trying to disable the last selected option, show warning
        setNotificationWarning(true);

        // Auto-hide warning after 3 seconds
        setTimeout(() => {
          setNotificationWarning(false);
        }, 3000);

        return;
      }
    }

    setNotificationWarning(false);
    setUserProfile({ ...userProfile, preferredContact: newPreferredContact });
  };

  const [collapsed, setCollapsed] = useState(false);

  const mainSidebarChange = (expanded: boolean) => {
    setCollapsed(expanded);
  };



  if (!userProfile) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div className="p-6 payment-card mobile-round">
      <Typography variant="h4" className="text-color font-bold mb-4">
        <span className="text-color">Profile Page</span>
      </Typography>

      <div className="space-y-6">
        {/* 1. PROFILE PICTURE & EDIT BUTTONS */}
        {/* Profile Picture Section */}
        <div className="flex items-center space-x-6">
          {userProfile.profilePicture ? (
            <img
              src={userProfile.profilePicture}
              alt="Profile"
              className="rounded-full w-32 h-32 object-cover"
            />
          ) : (
            <div
              className="rounded-full w-32 h-32 flex items-center justify-center bg-gray-500"
            >
              <span className="text-white text-3xl font-bold">
                {userProfile.firstname && userProfile.lastname
                  ? `${userProfile.firstname[0]}${userProfile.lastname[0]}`.toUpperCase()
                  : "NA"}
              </span>
            </div>
          )}

          {editMode && (
            <>
              <button
                onClick={handleChangePictureClick}
                className="bg-[#ffb2a4] rounded-md font-button button-shadow px-3 py-2 button-text-color font-family salmon-border-color"
              >
                Change Picture
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleProfilePictureChange}
              />
            </>
          )}
        </div>


        {/* 2. EDIT / SAVE PROFILE BUTTON */}
        <div className="mt-6 text-right">
          <button
            onClick={editMode ? handleSaveChanges : () => setEditMode(true)}
            className="bg-[#ffb2a4] rounded-md font-button button-shadow p-[10px] button-text-color font-family salmon-border-color"
          >
            {editMode ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        {/* 3. BASIC INFO FIELDS */}
        <div className="p-4 profile-bg rounded-lg">
          <Typography variant="h6" className="mb-4 text-color font-medium">
            <span className="text-color">Basic Information</span>
          </Typography>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <TextField
              label="First Name"
              className="rounded background-color"
              fullWidth
              value={userProfile.firstname}
              InputProps={{ readOnly: !editMode }}
              onChange={(e) => handleFieldChange("firstname", e.target.value)}
            />
            <TextField
              label="Last Name"
              className="rounded background-color"
              fullWidth
              value={userProfile.lastname}
              InputProps={{ readOnly: !editMode }}
              onChange={(e) => handleFieldChange("lastname", e.target.value)}
            />
            <TextField
              label="Email"
              className="rounded background-color"
              fullWidth
              value={userProfile.email}
              InputProps={{ readOnly: !editMode }}
              onChange={(e) => handleFieldChange("email", e.target.value)}
            />
            <TextField
              label="Phone"
              className="rounded background-color"
              fullWidth
              value={userProfile.phone}
              InputProps={{ readOnly: !editMode }}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
            />
          </div>

          {/* Notifications Section */}
          <div className="p-4 profile-bg rounded-lg">
            <Typography variant="h6" className="mb-4 text-color font-medium">
              <span className="text-color">Enable Notifications</span>
            </Typography>

            <FormGroup row>
              <FormControlLabel
                classes={{ label: "text-color" }}
                label="SMS"
                control={
                  <Checkbox
                    checked={userProfile.preferredContact === "text" || userProfile.preferredContact === "both"}
                    onChange={(e) => handlePreferredContactChange("text", e.target.checked)}
                    disabled={!editMode}
                    sx={{
                      color: "#aaa",
                      "&.Mui-checked": {
                        color: "checked-color",
                      },
                    }}
                  />
                }
              />
              <FormControlLabel
                classes={{ label: "text-color" }}
                label="Email"
                control={
                  <Checkbox
                    checked={userProfile.preferredContact === "email" || userProfile.preferredContact === "both"}
                    onChange={(e) => handlePreferredContactChange("email", e.target.checked)}
                    disabled={!editMode}
                    sx={{
                      color: "#aaa",
                      "&.Mui-checked": {
                        color: "checked-color",
                      },
                    }}
                  />
                }
              />
            </FormGroup>

            {/* Warning message if both are unchecked */}
            {notificationWarning && (
              <Typography variant="body2" className=" mt-2">
                <span className="text-color">You must select at least one notification method. This is required.</span>
              </Typography>
            )}
          </div>

        </div>

        {/* 5. AVAILABILITY SCHEDULE SECTION */}
        <div className="p-4 profile-bg rounded-lg">
          <Typography variant="h6" className="mb-4">
            <span className="mb-4 text-color font-medium">Availability Schedule</span>
          </Typography>
          <div className="flex flex-col gap-4">
            {userProfile.schedule.map((day) => (
              <div key={day.day} className="flex flex-wrap items-center gap-4">
                <Typography
                  variant="subtitle1"
                  className="text-color capitalize w-24 flex-shrink-0"
                >
                  <span className="text-color">{day.day}</span>
                </Typography>
                <div className="flex flex-wrap gap-4">
                  {day.shifts.map((shift, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <TextField
                        className="rounded background-color text-color"
                        label="Start"
                        type="time"
                        value={shift.startTime}
                        onChange={(e) =>
                          handleShiftChange(day.day, index, "startTime", e.target.value)
                        }
                        InputProps={{ readOnly: !editMode }}
                      />
                      <TextField
                        className="rounded background-color text-color"
                        label="End"
                        type="time"
                        value={shift.endTime}
                        onChange={(e) =>
                          handleShiftChange(day.day, index, "endTime", e.target.value)
                        }
                        InputProps={{ readOnly: !editMode }}
                      />
                      {editMode && (
                        <IconButton onClick={() => removeShift(day.day, index)}>
                          <RemoveCircleOutline />
                        </IconButton>
                      )}
                    </div>
                  ))}
                  {editMode && (
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<AddCircleOutline />}
                      onClick={() => addShift(day.day)}
                    >
                      Add Shift
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. LOCATIONS & ROLES SECTION (PLACEHOLDER) */}
        <div className="p-4 profile-bg rounded-lg">
          <Typography variant="h6" className="mb-4">
            <span className="mb-4 text-color font-medium">Locations &amp; Roles</span>
          </Typography>

          <Typography className="text-color">
            <ul className="list-disc pl-6 text-color">
              {userProfile.accounts.map((account, index) => (
                <li key={index} className="text-color">
                  <strong>{account.name}</strong> &mdash; {account.profile}
                  {account.venues && account.venues.length > 0 ? (
                    <ul className="list-disc pl-6 text-color">
                      {account.venues.map((venue, venueIndex) => (
                        <li key={venueIndex} className="text-color">
                          <strong>{venue.name || venue.venueId}</strong> &mdash; {venue.roles.length > 0 ? venue.roles.join(', ') : 'No roles assigned'}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-color">No venues available</span>
                  )}

                </li>
              ))}
            </ul>
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;














