import Link from "next/link";
import Image from "next/image";
// components/Navbar.tsx
export default function Navbar() {
  return (
    <header className="fixed top-0 right-0 w-full z-50 bg-transparent">
      <nav className="flex justify-end gap-10 px-12 py-6">
        <span>
          <Link href="/" className="uppercase tracking-widest text-sm font-serif text-black !text-black hover:underline">
            Home
          </Link>
        </span>
        <span>
          <Link href="/projects" className="uppercase tracking-widest text-sm font-serif text-black !text-black hover:underline">
            Projects
          </Link>
        </span>
        <span>
          <Link href="/experience" className="uppercase tracking-widest text-sm font-serif text-black !text-black hover:underline">
            Experience
          </Link>
        </span>
        <span>
          <Link href="/contact" className="uppercase tracking-widest text-sm font-serif text-black !text-black hover:underline">
            Contact
          </Link>
        </span>
      </nav>
    </header>
  );
}



// components/Navbar.tsx
/*
export default function Navbar() {
  return (
    
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-neutral-950/70 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <a href="/" className="font-bold tracking-wide text-white">LOGO</a>
        <a href="/about" className="text-sm text-neutral-300 hover:text-white">About</a>
      </nav>
    </header>
    */
   /*
   <header classname="w-full absolute z-10">  
    <nav className="max-w-[1440px] mx-auto flex justify-between items-center sm:px-16 px-6 py-4">
      <Link href="/" className="flex justify-between items-center">
        <Image>
          src="/logo.png"
          alt="logo"
          width={100}
          height={100}
          className="object-contain"
        </Image>
      </Link>
      <div className="flex items-center space-x-4">
        <Link href="/about" className="flex justify-between items-center">About</Link>
        <Custombutton />
      </div>
    </nav>
   <header/>
   
  );
}
  */
