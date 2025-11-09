import { Heebo } from "next/font/google";
import Image from "next/image";
import FeaturePostCard from "./featurePostCard";
const heebo = Heebo({ subsets: ["latin"] });

export default function FeaturePost() {
  return (
    <div className="w-[919px] mx-auto p-6">
      <h2 className={`${heebo.className} text-[22px] font-medium mb-8`}>
        Featured works
      </h2>
      
      <div className="flex flex-col gap-12">
        {/* First Feature Item */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-[246px] h-[180px] flex-shrink-0">
            <Image
              src="/Rectangle-30.png"
              alt="Rectangle-30"
              width={246}
              height={180}
              className="object-cover"
            />
          </div>
          <div className="flex-grow relative bottom-2">
            <FeaturePostCard />
          </div>
        </div>

        {/* Second Feature Item */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-[246px] h-[180px] flex-shrink-0">
            <Image
              src="/Rectangle-32.png"
              alt="Rectangle-32"
              width={246}
              height={180}
              className="object-cover"
            />
          </div>
          <div className="flex-grow relative bottom-2">
            <FeaturePostCard />
          </div>
        </div>

        {/* Third Feature Item */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-[246px] h-[180px] flex-shrink-0">
            <Image
              src="/Rectangle-34.png"
              alt="Rectangle-34"
              width={246}
              height={180}
              className="object-cover"
            />
          </div>
          <div className="flex-grow relative bottom-2">
            <FeaturePostCard />
          </div>
        </div>
      </div>
    </div>
  );
}













// import { Heebo } from 'next/font/google'
// import Image from 'next/image'
// import React from 'react'

// const heebo = Heebo({subsets:["latin"]})
// const FeatureWorks = () => {
//   return (
// <div className=' my-[66px] md:h-[502px] flex flex-col-2 justify-evenly bg-blue-300'>
// <div className='w-[152px] h-[32px] mt-[1246px] ml-[237px] rounded-md'>
// <h1 className={`${heebo.className} font-md text-[22px] leading-[32.31px] mb-3`}>Featured Works</h1>
// <Image className='my-10' src={"/Rectangle-30.png"} alt='Rectangle-30' width={246} height={1810}/>
// <Image className='my-10' src={"/Rectangle-32.png"} alt='Rectangle-32' width={246} height={180}/>
// <Image className='my-10' src={"/Rectangle-34.png"} alt='Rectangle-34' width={246} height={180}/>
// </div>

// <div className='w-[663.46px] h-[896.3px] mt-[1283.9px] ml-[492.54px] rounded-[5px]'>
//     text
// </div>
//     </div>
//   )
// }

// export default FeatureWorks
