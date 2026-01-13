import { Chip, Divider } from "@mui/material"
import Image from "next/image"
import google from '../../../public/images/google.svg'
import facebook from '../../../public/images/facebook.svg';
import linkedin from '../../../public/images/linkedin.svg';
import github from '../../../public/images/github.svg'
import { useEffect, useState } from "react";
import { SharedService } from "@/services/shared.service";


const SocialLogin = () => {
    const sharedService = SharedService.prototype
    const [ssoInfo, setSsoInfo] = useState<any>();
    const ssoNavigation = (authType: string) => {
        if (ssoInfo[authType]) {
            let __url = '';
            __url = `${ssoInfo[authType]}&${ssoInfo[authType]['ref']}=login`
            window.open(__url, "_self");
        }
    };

    const getAuthTypeInfo = async () => {
        sharedService.get('auth/providers').then((res: any) => {
            setSsoInfo(res);
        })
    }

    useEffect(() => {
        getAuthTypeInfo()
    }, [])
    return (
        <>
            <Divider sx={{ marginTop: '12px', borderColor: '#ECECED' }} >
                <Chip
                    label="or"
                    size="small"
                    sx={{
                        display: 'inline-block',
                        margin: 0,
                        height: 40,
                        width: 40,
                        backgroundColor: '#fff',
                        borderRadius: '50%',
                        textAlign: 'center',
                        lineHeight: '40px',
                        color: '#000',
                        fontWeight: 700,
                        fontSize: '16px'
                    }}
                />
            </Divider>
            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'center' }}>
                <button
                    type="button"
                    className="btn btn-link btn-floating-mx-1"
                    onClick={() => ssoNavigation('google')}
                >
                    <Image src={google} alt="Google" width={24} height={24} />
                </button>
                <button
                    type="button"
                    className="btn btn-link btn-floating-mx-1"
                    onClick={() => ssoNavigation('facebook')}
                >
                    <Image src={facebook} alt="facebook" width={24} height={24} />
                </button>
                <button
                    type="button"
                    className="btn btn-link btn-floating-mx-1"
                    onClick={() => ssoNavigation('linkedin')}
                >
                    <Image src={linkedin} alt="linkedin" width={24} height={24} />
                </button>
                <button
                    type="button"
                    className="btn btn-link btn-floating-mx-1"
                    onClick={() => ssoNavigation('github')}
                >
                    <Image src={github} alt="github" width={24} height={24} />
                </button>
            </div>
        </>
    )
}

export default SocialLogin