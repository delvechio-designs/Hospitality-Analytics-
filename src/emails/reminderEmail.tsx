import * as React from "react";

// 1) Inline the props definitions
interface FooterLinkProps {
  icon: string;
  alt: string;
  className?: string;
}

interface BenefitItemProps {
  text: string;
}

// 2) FooterLink component (inline)
const FooterLink: React.FC<FooterLinkProps> = ({ icon, alt, className }) => (
  <img
    loading="lazy"
    src={icon}
    alt={alt}
    className={`object-contain shrink-0 ${className}`}
  />
);

// 3) BenefitItem component (inline)
const BenefitItem: React.FC<BenefitItemProps> = ({ text }) => <li>{text}</li>;

// 4) The main "ReminderEmail" component (inline)
// This component does not require any props.
export const ReminderEmail: React.FC = () => {
  const benefits = [
    { text: "Access powerful tools to collaborate with your team." },
    { text: "Streamline your operations and elevate your guests' experience." },
    { text: "Enjoy all the benefits and features available to your role." },
  ];

  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-start px-20 pt-32 pb-16 w-full bg-white max-md:px-5 max-md:pt-24 max-md:max-w-full">
        <h1 className="text-5xl font-bold text-teal-700 max-md:max-w-full max-md:text-4xl">
          Continue Setting Up Your Jinni Hospitality Account
        </h1>

        <div className="mt-12 text-3xl text-slate-700 max-md:mt-10 max-md:max-w-full">
          Hello,
          <br />
          <br />
          We noticed you started your onboarding journey with Jinni Hospitality
          but didn't finish the process.
          <br />
          <br />
          We're here to help you get the most out of your new account.
          <br />
          <br />
          <span className="font-bold">Why Complete Onboarding?</span>
          <ul>
            {benefits.map((benefit, index) => (
              <BenefitItem key={index} text={benefit.text} />
            ))}
          </ul>
          <br />
          When you're ready, click below to pick up right where you left off:
        </div>

        <button
          className="px-12 py-3.5 mt-16 text-3xl text-center bg-red-300 rounded-xl border-2 border-red-300 border-solid leading-[49px] shadow-[0px_5px_10px_rgba(0,0,0,0.25)] text-slate-700 max-md:px-5 max-md:mt-10"
          onClick={() => {}}
          tabIndex={0}
        >
          Continue Onboarding
        </button>

        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/be266aba959788e6f023a6846462f7c08e03bb6b7c3478ed87366b504e50e59a?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
          alt="Jinni Hospitality onboarding illustration"
          className="object-contain mt-16 w-full aspect-[1000] max-w-[1133px] max-md:mt-10 max-md:max-w-full"
        />

        <div className="self-center mt-14 text-3xl leading-[49px] text-zinc-500 max-md:mt-10 max-md:max-w-full">
          You're receiving this email because you have a Jinni Hospitality
          Account. This email is not
          <br />
          a marketing or promotional email. That is why this email does
          not contain an unsubscribe
          <br />
          link. You will receive this email even if you have unsubscribed from
          Jinni Hospitality's
          <br />
          marketing emails.
        </div>

        <div className="flex flex-wrap gap-10 mt-20 w-full max-w-[971px] max-md:mt-10 max-md:max-w-full">
          <div className="flex gap-8 items-start my-auto">
            <FooterLink
              icon="https://cdn.builder.io/api/v1/image/assets/TEMP/52f747b3177f9766256b9c1ff61df3ea99ee9ff84291a61c37918c09620e8de0?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
              alt="Jinni Hospitality logo"
              className="self-end mt-10 aspect-[0.62] w-[31px]"
            />
            <FooterLink
              icon="https://cdn.builder.io/api/v1/image/assets/TEMP/87f085d8b00e34fd72773078ae4ca53604c26942b4fc94c5cec902cf5ceb4e08?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
              alt="Additional information icon"
              className="self-start w-5 aspect-[0.51]"
            />
          </div>
          <div className="grow shrink text-3xl leading-[49px] text-zinc-500 w-[707px] max-md:max-w-full">
            Endless Possibilities, As You Wish
            <br />
            Jinni Hospitality, 2540 Highland View Drive, Sacramento
            <br />
            CA, 95821 - 323.844.8965 | Privacy Policy
          </div>
        </div>
      </div>
    </div>
  );
};
