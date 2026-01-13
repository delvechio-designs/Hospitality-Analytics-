"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, IconButton, InputAdornment, TextField } from "@mui/material";
import Typography from "@mui/material/Typography";
import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { showToast } from "@/components/common/toast";
import { useTranslation } from "next-i18next";
import { SharedService } from "@/services/shared.service";
import globalAxiosInterceptor from "@/interceptors/globalAxiosInterceptor";
// import useTranslationHook from '@/components/common/custom-hook';

interface FieldValues {
  [key: string]: string;
}

const UpdatePasswordComponent: React.FC = () => {
  const router: any = useRouter();
  const sharedService = SharedService.prototype;
  const [formErrors, setFormErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [fieldValues, setFieldValues] = useState<FieldValues>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(true);
  const [password, setPassword] = useState(true);
  const [passwordFormat, setPasswordFormat] = useState(false);
  const [conPassword, setConPassword] = useState(true);
  const [matchPassword, setMatchPassword] = useState("");
  const { t } = useTranslation("translation");

  const validateForm = (formData: any) => {
    let valid = true;
    const newErrors = { ...formErrors };
    if (!formData.oldPassword.trim()) {
      newErrors.oldPassword = "Old password is required";
      valid = false;
    } else {
      newErrors.oldPassword = "";
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "New password is required";
      valid = false;
    } else if (
      !/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/.test(
        formData.newPassword.trim()
      )
    ) {
      setPasswordFormat(true);
      valid = false;
    } else {
      newErrors.newPassword = "";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm password is required";
      valid = false;
    } else if (
      formData.newPassword.trim() !== formData.confirmPassword.trim()
    ) {
      newErrors.confirmPassword =
        "New password and confirm password does not match";
      valid = false;
    } else {
      newErrors.confirmPassword = "";
    }
    setFormErrors(newErrors);
    return valid;
  };

  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const trimmedValue = value.trim();
    const newErrors = { ...formErrors };

    if (eventType === "focus") {
      // Clear errors on focus
      newErrors[name as keyof typeof formErrors] = "";
    } else if (eventType === "change") {
      if (name === "oldPassword") {
        newErrors.oldPassword = trimmedValue
          ? ""
          : `${t("Old password is required")}`;
        if (trimmedValue.includes(" ")) {
          newErrors.oldPassword = "Old password should not contain spaces";
        }
      } else if (name === "newPassword") {
        newErrors.newPassword = trimmedValue
          ? ""
          : `${t("New password is required")}`;
        if (
          !/^(?!.*\s)(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/.test(
            trimmedValue
          )
        ) {
          setPasswordFormat(true);
        } else {
          setPasswordFormat(false);
          setMatchPassword(trimmedValue);
        }
      } else if (name === "confirmPassword") {
        newErrors.confirmPassword = trimmedValue
          ? ""
          : `${t("Confirm password is required")}`;
        newErrors.confirmPassword =
          trimmedValue !== matchPassword.trim()
            ? `${t("New password and confirm password does not match")}`
            : "";
      }
    }

    setFieldValues((prevAllValues) => ({
      ...prevAllValues,
      [name]: trimmedValue,
    }));
    setFormErrors(newErrors);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const formData = new FormData(event.currentTarget);
    const allValues: any = {};

    formData.forEach((value, key) => {
      allValues[key] = value;
    });
    const values: any = {
      old_password: formData.get("oldPassword") as string,
      password: formData.get("newPassword") as string,
    };
    if (validateForm(allValues)) {
      try {
        const response = await globalAxiosInterceptor.get(`/me`);
        let { userId: id, } = response.data.result;

        const responseUpdate = await globalAxiosInterceptor.put(`/admin/admin/users/${id}/reset`, allValues);

        let res: any = responseUpdate.data;
        console.log({ res })
        setSubmitted(false);
        showToast(res?.message, "success");
        router.push("/settings");
      } catch (error: any) {
        // Handle the error here
        showToast(error.data?.message || error.data.error?.message, "error");
        setSubmitted(false);
      }
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <div className="container d-flex flex-wrap justify-content-center">
        <div className="w-100 d-flex flex-wrap justify-content-center mt-4">
          <div className="card-fix-width">
            <Typography
              component={"h4"}
              variant={"h4"}
              className="px-3 fw-500 card-fix-width lh-1"
            >
              <span className="text-color">{t("resetpasswordTitle")}</span>
            </Typography>
            <Typography
              component={"p"}
              variant={"subtitle2"}
              className={
                passwordFormat
                  ? "px-3 card-fix-width text-danger pt-3"
                  : "px-3 card-fix-width text-muted pt-3"
              }
            >
              <span className="text-color">{t("validationTitle")}</span>
            </Typography>
          </div>
        </div>
        <div className="profile-bg shadow-xl rounded card-fix-width p-3 m-3">
          <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
            {/* OLD PASSWORD */}
            <TextField
              className="background-color text-color"
              margin="normal"
              required
              fullWidth
              id="oldPassword"
              type={showPassword ? "password" : "text"}
              label={t("OldpasswordTitle")}
              name="oldPassword"
              error={!!formErrors.oldPassword}
              helperText={formErrors.oldPassword}
              onFocus={(e) => handleChange(e, "focus")}
              onChange={(e) => handleChange(e, "change")}
              value={fieldValues?.oldPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPassword((prev) => !prev);
                      }}
                      edge="end"
                      tabIndex={-1}
                      // Give the IconButton a class or style if you want
                      className="text-color"
                    >
                      {showPassword ? (
                        <VisibilityOff className="text-color" />
                      ) : (
                        <Visibility className="text-color" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              autoFocus
            />

            {/* NEW PASSWORD */}
            <TextField
              className="background-color text-color"
              margin="normal"
              required
              fullWidth
              name="newPassword"
              label={t("newpasswordTitle")}
              type={password ? "password" : "text"}
              id="newPassword"
              error={!!formErrors.newPassword}
              helperText={formErrors.newPassword}
              onFocus={(e) => handleChange(e, "focus")}
              onChange={(e) => handleChange(e, "change")}
              value={fieldValues?.newPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPassword((prev) => !prev);
                      }}
                      edge="end"
                      tabIndex={-1}
                      className="text-color"
                    >
                      {password ? (
                        <VisibilityOff className="text-color" />
                      ) : (
                        <Visibility className="text-color" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* CONFIRM PASSWORD */}
            <TextField
              className="background-color text-color"
              margin="normal"
              required
              fullWidth
              name="confirmPassword"
              label={t("confirmpasswordTitle")}
              type={conPassword ? "password" : "text"}
              id="confirmPassword"
              error={!!formErrors.confirmPassword}
              helperText={formErrors.confirmPassword}
              onFocus={(e) => handleChange(e, "focus")}
              onChange={(e) => handleChange(e, "change")}
              value={fieldValues?.confirmPassword}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={(e) => {
                        e.stopPropagation();
                        setConPassword((prev) => !prev);
                      }}
                      edge="end"
                      tabIndex={-1}
                      className="text-color"
                    >
                      {conPassword ? (
                        <VisibilityOff className="text-color" />
                      ) : (
                        <Visibility className="text-color" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={submitted}
              className="bg-[#ffb2a4] rounded-md font-button button-shadow p-[10px] button-text-color font-family salmon-border-color mt-3 mb-2"
            >
              {t("updateTitle")}
            </button>
          </Box>
        </div>
      </div>
    </>
  );
};

export default UpdatePasswordComponent;
