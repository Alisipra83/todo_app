import React from "react";
import {
  ClerkProvider,
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
const Navbar = () => {
  return (
    <>
      <div>
        <nav className="bg-orange-300">
          <ul className="flex justify-between items-center">
            <h1 className="p-2 text-2xl font-bold">TODO</h1>
            <div className="flex">
            
           <Link href={"/"}>  <li className="p-2 m-2 font-bold cursor-pointer">Home</li></Link> 
              <Link href={"/about"}><li className="p-2 m-2 font-bold cursor-pointer">About us</li></Link>
              
              <div className="p-2 m-2 font-bold  rounded-2xl cursor-pointer border-2 outline-2 outline-amber-300 ">

              <SignedOut>
                <SignInButton />
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
              </div>
            </div>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
