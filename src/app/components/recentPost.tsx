import { Heebo } from 'next/font/google'
import Link from 'next/link'
import RecentPostCard from './recentPostCard'

const heebo = Heebo({subsets:['latin']})

const RecentPost = () => {
  return (
    <div className='bg-recentBackground my-[66px] md:h-[502px] flex flex-col justify-evenly'>
      <div className='w-[92%] md:w-[1030px] p-6 mx-auto flex flex-col justify-between'>

        <div className='flex flex-row justify-between'>
        <h2 className={`${heebo.className} text-[22px] font-medium`}>Recent Post</h2>
        <Link href={""} className={`${heebo.className} text-[22px] text-myPink 
        font-medium`}>View all</Link>
        </div>
        <div className='mt-[16px] flex flex-col space-y-3 md:space-y-0 md:flex-row justify-between'>
            <RecentPostCard />
            <RecentPostCard />
        </div>
      </div>


      {/* <div className='w-[483px] h-[356px] flex items-center bg-white'>
        <div className='m-auto w-[391px] h-[280px] flex flex-col items-start justify-between'>
            <h2 className={`${heebo.className} font-bold text-[26px]`}>
            Making a design system from scratch</h2>
            <div className='w-[301.28px] h-[42.12px] flex items-center justify-between'>
                <p className={`${heebo.className} text-[18px] font-normal text-black/70`}>12 Feb 2020</p>
                <p className={`${heebo.className} text-[18px] font-normal text-black/70`}>|</p>
                <p className={`${heebo.className} text-[18px] font-normal text-black/70`}>
                Design, Pattern</p>
            </div>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do
             amet sint. Velit officia consequat duis enim velit mollit.
             Exercitation veniam consequat sunt nostrud amet.</p>
        </div>
      </div> */}
    </div>
  )
}

export default RecentPost
