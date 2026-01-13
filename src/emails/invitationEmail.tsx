import * as React from "react";

// 1) Define types inline
interface ImageProps {
  image: string;
  altText: string;
  className?: string;
}

interface FooterContentProps {
  address: string;
  phone: string;
}

export interface User {
  firstName: string;
  lastName: string;
  tenantRole: string;
}

export interface InvitationEmailProps {
  user: User;
}

// 2) RawImage component (inline)
const RawImage: React.FC<ImageProps> = ({ image, altText, className }) => (
  <img src={image} alt={altText} className={className} />
);

// 3) Footer component (inline)
const Footer: React.FC<FooterContentProps> = ({ address, phone }) => (
  <div className="flex gap-24 items-center w-full max-w-[971px] max-sm:flex-col max-sm:gap-10 max-sm:text-center">
    <div className="flex gap-8 items-center max-sm:justify-center">
      <RawImage
        image="https://cdn.builder.io/api/v1/image/assets/TEMP/e451b956c8c7dfe2b3a66ba461330ff17ba374780eaa2997aad4b24a63b84c40?apiKey=30d4beefa4e34f04b1c767f4598e057f&"
        altText="Jinni logo"
        className="object-contain h-[50px] w-[31px]"
      />
      <RawImage
        image="https://cdn.builder.io/api/v1/image/assets/TEMP/87f085d8b00e34fd72773078ae4ca53604c26942b4fc94c5cec902cf5ceb4e08?apiKey=30d4beefa4e34f04b1c767f4598e057f&"
        altText="Jinni icon"
        className="object-contain w-5 h-[39px]"
      />
    </div>
    <div className="text-3xl leading-[49px] text-zinc-500 max-md:text-2xl max-md:leading-relaxed max-sm:text-2xl max-sm:leading-normal">
      <span>Endless Possibilities, As You Wish</span>
      <br />
      <span>{address}</span>
      <br />
      <span>{phone} | Privacy Policy</span>
    </div>
  </div>
);

// 4) InvitationEmail component (inline), using RawImage + Footer
export const InvitationEmail: React.FC<InvitationEmailProps> = ({ user }) => {
  return (
    <div className="flex flex-col items-center px-20 py-28 mx-auto my-0 w-full bg-white max-w-[1355px] max-md:px-10 max-md:py-24 max-sm:px-5 max-sm:py-16">
      <div className="self-start mb-11 text-5xl font-bold text-teal-700 max-md:text-5xl max-sm:text-4xl">
        You're invited to {user.firstName}'s team
      </div>
      <div className="self-start mb-16 text-3xl leading-normal text-slate-700 max-md:text-2xl max-md:leading-relaxed max-sm:text-2xl max-sm:leading-normal">
        <span>Hello,</span>
        <br />
        <br />
        <span>
          {user.firstName} has invited you to join {user.firstName}'s team as a{" "}
          {user.tenantRole}.
        </span>
        <br />
        <span>Accept to start collaborating together.</span>
      </div>
      <button
        className="self-start px-12 py-3.5 text-3xl bg-red-300 rounded-xl border-2 border-red-300 border-solid transition-transform cursor-pointer duration-[0.2s] shadow-[0px_5px_10px_rgba(0,0,0,0.25)] text-slate-700 max-md:px-10 max-md:py-3 max-md:text-2xl max-sm:px-5 max-sm:py-3 max-sm:w-full max-sm:text-xl max-sm:text-center"
        onClick={() => {}}
        tabIndex={0}
      >
        Accept Invitation
      </button>
      <div className="mx-0 mt-20 mb-14 w-full h-px bg-zinc-100" />
      <div className="mb-20 text-3xl text-center leading-[49px] max-w-[1000px] text-zinc-500 max-md:text-2xl max-md:leading-relaxed max-sm:text-2xl max-sm:leading-normal">
        You're receiving this email because you have a Jinni Hospitality
        Account. This email is not a marketing or promotional email. That is
        why this email does not contain an unsubscribe link. You will receive
        this email even if you have unsubscribed from Jinni Hospitality's
        marketing emails.
      </div>
      <Footer
        address="Jinni Hospitality, 2540 Highland View Drive, Sacramento CA, 95821"
        phone="323.844.8965"
      />
    </div>
  );
};
