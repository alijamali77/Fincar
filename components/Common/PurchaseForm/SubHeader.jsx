

function SubHeader({company}) {
    return ( 
      <div className="text-center text-zinc-500 text-[22px]  2xl:text-[28px] font-semibold leading-28px ">{company ? "Powered by Fincar" : "Customise your Novated Lease Quote"}</div>
     );
}

export default SubHeader;