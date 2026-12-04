import Image from "next/image";

const AuthCard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="card card-side bg-base-100 shadow-sm max-w-2xl mx-auto">
      <figure className="flex-1/2">
        <Image
          src="/taka.avif"
          alt="Taka"
          width={672}
          height={716}
          className=""
        />
      </figure>
      <div className="card-body flex-1/2">{children}</div>
    </div>
  );
};

export default AuthCard;
