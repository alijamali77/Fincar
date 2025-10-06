import NextImage from "@/components/Common/NextImage";

function Services({ children }) {
  return (
    <div className="p-10px rounded-full tracking-0.15 bg-brandIndigo flex justify-center gap-10px">
      <div className="flex items-center justify-center">
        <NextImage
          src="/img/Icon/task_alt.svg"
          className="w-24px h-24px "
          width="24"
          height="24"
          alt="task_alt"
        />
      </div>
      <div className="text-16px font-semibold tracking-0.15 text-brandBlue">
        {children}
      </div>
    </div>
  );
}

export default Services;
