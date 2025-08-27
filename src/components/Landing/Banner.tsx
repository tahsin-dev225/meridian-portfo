'use client'
import React from 'react';
import Navbar from '../shared/Navbar';
import { FaCircleInfo } from 'react-icons/fa6';

type dataType = {
    name : string;
    title: string;
}

const data:dataType[] =[
    {
        name : "Borrowing Fee",
        title: "0.50%",
    },
    {
        name : "TVL",
        title: "3.13M TLOS ($1.01M)",
    },
    {
        name : "Troves",
        title: "20",
    },
    {
        name : "USDM supply",
        title: "237k",
    },
    {
        name : "USDM in Stability Pool",
        title: "ad",
    },
    {
        name : "Staked MST",
        title: "41.0k (17.3%)",
    },
    {
        name : "Total Collateral Ratio",
        title: "2.86M",
    },
    {
        name : "TLOS Oracle Price",
        title: "425.8%",
    },
    {
        name : "MST Price",
        title: "$0.3222",
    },
    {
        name : "MST Market Cap",
        title: "$0.1180",
    },
    {
        name : "Total TVL",
        title: "$970K",
    },
    {
        name : "Recovery Model",
        title: "No",
    },
]

const Banner = () => {
    return (
        <div className='bg-[url("/img/mer-portbg.png")] relative min-h-[480px] md:min-h-[600px] lg:min-h-[710px] '>
                <Navbar></Navbar>
            <div className="max-w-[1290px] mx-auto w-[98%] z-20 relative smd:w-[85%] md:w-[80%] lg:w-[70%]">
                <div className="text-white pt-[50px] sm:pt-[55px] md:pt-[70px] lg:pt-[90px] xl:pt-[100px]">
                    <p className="text-[14px] text-center mx-auto font-bold">Mint</p>
                    <div className="bg-[#3AD7DC] mt-2 mb-4 w-[110px] mx-auto h-[2px]"></div>
                    <h2 className='text-[32px] sm:text-[42px] md:text-[45px] lg:text-[58px] xl:text-[65px] tracking-[0px] leading-[37px] sm:leading-[42px] lg:leading-[65px] xl:leading-[65px]  mx-auto text-center font-bold'>
                        Over-Collateralized And <br className='hidden md:block' /> Fully Decentralized Stablecoin
                    </h2>
                </div>
                <div className="absolute text-[#353535] mt-12 bg-[#EAEBED] w-full mx-auto rounded-xl px-4 md:px-20 pt-2 xsm:pt-4 md:pt-6">
                    <h4 className=' font-semibold p-3 xsm:p-4'>Trave</h4>
                    <div className="bg-white px-4 shadow-xl shadow-amber-300/5 py-3 rounded-[5px] w-full">
                        <div className="flex gap-2.5 items-center text-[15px] sm:text-[] md:text-[17px] lg:text-[] xl:text-[18px] font-semibold">
                            <FaCircleInfo />
                            <p className="">{"You haven't borrowed USCDM yet."}</p>
                        </div>
                        <p className="text-[12px] md:text-[13px]  xl:text-[14px] text-[#353535c9] my-2">You can borrow USDM by opening a Trove.</p>
                        <div className="flex justify-end">
                            <button className='px-4 py-2.5 rounded bg-[#2A375E] text-[] sm:text-[] md:text-[] lg:text-[] text-white'>Open Trove</button>
                        </div>
                    </div>
                    <div className="bg-[#F8F8F8] mt-4 md:mt-8 p-4 rounded ">
                        <h4 className=' font-semibold mb-2.5'>Meridian Statistics</h4>
                        <h4 className='my-2 '>Protocol </h4>
                        <div className="w-full">
                            {
                                data?.map((item)=><div key={item?.title} className="flex text-[11px] sm:text-[14px] md:text-[] lg:text-[] xl:text-[15px] text-[#7b7272c9] font-extralight justify-between border-b border-[#DDDDDD]">
                                    <p className="w-full">{item?.name}</p>
                                    <p className="w-[70%]">{item?.title}</p>
                                </div> )
                            }
                        </div>

                    </div>
                </div>
            </div>


            <div className="absolute size-[100px] sm:size-[16px] lg:size-[400px] -left-[16%] top-[20%] rounded-full bg-[#35d8c5a5] blur-[200px]"></div>
            <div className="absolute size-[100px] sm:size-[16px] lg:size-[400px] bottom-[10%] -left-[16%] rounded-full bg-[#a72a3dc5] blur-[200px]"></div>
        </div>
    );
};

export default Banner;