"use client";

import { useMemo } from "react";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import HamburgerFlowingMenu from "./HamburgerFlowingMenu";

export function MainMenu() {
  const baseMenuItems = useMemo(() => [
    { 
      link: '/', 
      text: 'Home', 
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80' 
    },
    { 
      link: '/developers', 
      text: 'Developers', 
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80' 
    },
    { 
      link: '/project-showcases', 
      text: 'Project Showcases', 
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80' 
    },
    {
      link: '/services',
      text: 'Services',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80'
    }
  ], []);

  const signInMenuItems = useMemo(() => [
    { 
      link: '/sign-in', 
      text: 'Login / Sign Up', 
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80' 
    }
  ], []);

  return (
    <>
      <div className="fixed top-0 left-0 z-50 p-4">
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
      <div className="fixed top-0 right-0 z-50 p-4">
        <SignedOut>
          <HamburgerFlowingMenu items={[...baseMenuItems, ...signInMenuItems]} />
        </SignedOut>
        <SignedIn>
          <HamburgerFlowingMenu items={baseMenuItems} />
        </SignedIn>
      </div>
    </>
  );
}
