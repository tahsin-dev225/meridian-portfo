"use client"
import { Drawer } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { BiPhone, BiX } from 'react-icons/bi';
import { MdEmail, MdMenu } from 'react-icons/md';

type NavItem = {
  name: string;
  href: string;
};

export const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleDrawer = (open: boolean) => () => {
    setIsOpen(open);
  };

    return (
        <div className='w-[98%] sm:w-[96%] lg:w-[90%] mx-auto md:py-4 grid grid-cols-2 text-[#E8EFF4] md:grid-cols-12 lg:grid-cols-12 z-50 container'>
            <Image src={'/img/merLogo.png'} className='w-[45px] md:w-[60px] py-1 col-span-1 xl:col-span-2' height={120} width={120} alt='logo'/>
            <div className="hidden md:flex lg:gap-3 mx-auto items-center md:col-span-5 xl:col-span-5">
                {navItems?.map((item) => (
                    <Link
                    className={`px-3 items-center font-tight text-[12px]  font-bold text-[#E8EFF4] py-2.5 h-max  ${
                        item.name === "HOME" && "bg-[#8FEF2F] text-white!"
                    } `}
                    key={item.name}
                    href={item.href}
                    >
                    {item.name}
                    </Link>
                ))}
            </div>

            <div className="md:flex hidden gap-3 justify-end md:col-span-6 lg:col-span-6 xl:col-span-5">
                <div className="flex items-center gap-2">
                    <div className="rounded-full bg-white flex items-center justify-center size-6 lg:size-8 xl:size-9">
                        <MdEmail className='text-black text-xl' />
                         
                    </div>
                    <p className="text-[10px] lg:text-[11px] xl:text-[13px] font-bold">
                        TEAM@MERIDIANVENTURES.CO.UK
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="rounded-full bg-white flex items-center justify-center size-6 lg:size-8 xl:size-9">
                        <BiPhone className='text-black text-xl' />
                    </div>
                    <p className="text-[10px] lg:text-[11px] xl:text-[13px] font-bold">
                        (+420) 318 568 511
                    </p>
                </div>
            </div>
            <div className="flex items-center justify-end">
                {isOpen ? (
                    <BiX
                        onClick={toggleDrawer(false)}
                        className="size-9 lg:size-[41px] mx-3 sm:mx-5 md:hidden"
                    />
                    ) : (
                    <MdMenu
                        onClick={toggleDrawer(true)}
                        className="size-9 lg:size-[41px] mx-3 sm:mx-5 md:hidden"
                    />
                )}
            </div>
            
            <Drawer
              anchor={"right"}
              open={isOpen}
              onClose={toggleDrawer(false)}
            >
                <div className="p-2 h-[95%] my-auto flex flex-col justify-between ">
                        <div className="justify-between w-[200px] transition-transform ease-in-out delay-1000 z-50 flex flex-col ">
                            <BiX
                                onClick={toggleDrawer(false)}
                                className="size-9 lg:size-[36px]  md:hidden"
                            />
                            {navItems?.map((item) => (
                                <Link
                                className={`w-full items-center font-tight text-[16px] border-b border-gray-200 font-bold text-[#10161B] py-2.5 h-max  ${
                                    item.name === "HOME" && "bg-[#8FEF2F] text-black!"
                                } `}
                                key={item.name}
                                href={item.href}
                                >
                                {item.name}
                                </Link>
                            ))}
                    </div>
                    <div className="flex flex-col gap-3 ">
                        <div className="flex items-center gap-2">
                            <div className="rounded-full bg-white flex items-center justify-center size-6 lg:size-8 xl:size-9">
                                <MdEmail className='text-black text-xl' />
                            </div>
                            <p className="text-[10px] lg:text-[11px] xl:text-[13px] font-bold">
                                TEAM@MERIDIANVENTURES.CO.UK
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="rounded-full bg-white flex items-center justify-center size-6 lg:size-8 xl:size-9">
                                <BiPhone className='text-black text-xl' />
                            </div>
                            <p className="text-[10px] lg:text-[11px] xl:text-[13px] font-bold">
                                (+420) 318 568 511
                            </p>
                        </div>
                    </div>
                </div>
            </Drawer>

        </div>
    );
};

export default Navbar;