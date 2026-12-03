import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-main" data-theme="dark">
      <div className="max-w-360 mx-auto px-5 py-20">
        <div>
          <Image
            src="/branding/logo-dark.svg"
            alt="Logo"
            width={219}
            height={28}
          />
        </div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </footer>
  );
};

export default Footer;
