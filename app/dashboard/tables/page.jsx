
const page = () => {

  return (
   <>
   {/* skel loading */}
   <div className="p-6 space-y-6  min-h-screen">
      <div className=" skeleton w-full   rounded-2xl p-6  min-h-[380px] flex items-center justify-center"></div>
      <div className="w-full  skeleton  rounded-2xl p-6  min-h-[380px] flex items-center justify-center"></div>
    </div>
   </>
  )
}

export default page