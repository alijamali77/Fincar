import Image from "@/components/Common/NextImage";

function Header({className}) {
  return (
    <div className={`bg-brandBlue flex justify-center items-center py-5 w-full ${className}`}>
      <Image alt={'logo'} src="/img/Logo/LogoWhite.png" width="172" height="50" />
    </div>
  );
}

export default Header;
