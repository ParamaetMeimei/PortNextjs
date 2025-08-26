import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex flex-col items-center gap-4">
        {/* Social icons row */}
        <div className="flex justify-center gap-8">
          <Link href="https://www.facebook.com/Messie11191may" target="_blank" rel="noopener noreferrer">
            <Image
              src="/assets/icons/facebook.png"
              alt="Facebook"
              width={32}
              height={32}
              className="hover:opacity-80 transition"
            />
          </Link>
          <Link href="https://www.instagram.com/77meridaa?igsh=MWtldnNmMHI0bTF0aA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
            <Image
              src="/assets/icons/instagram.png"
              alt="Instagram"
              width={32}
              height={32}
              className="hover:opacity-80 transition"
            />
          </Link>
          <Link href="https://youtube.com/@merida77?si=lxXmZfCFtvBdU9p9" target="_blank" rel="noopener noreferrer">
            <Image
              src="/assets/icons/youtube.png"
              alt="YouTube"
              width={32}
              height={32}
              className="hover:opacity-80 transition"
            />
          </Link>
          <Link href="https://x.com/l3rxox?s=21&t=SrE7HprQrRIautVY8pjVeA" target="_blank" rel="noopener noreferrer">
            <Image
              src="/assets/icons/x.png"
              alt="X / Twitter"
              width={32}
              height={32}
              className="hover:opacity-80 transition"
            />
          </Link>
          <Link href="https://www.tiktok.com/@meridaa44?_t=ZS-8z6XmfLk1aP&_r=1" target="_blank" rel="noopener noreferrer">
            <Image
              src="/assets/icons/tiktok.png"
              alt="TikTok"
              width={32}
              height={32}
              className="hover:opacity-80 transition"
            />
          </Link>
        </div>

        {/* Copyright */}
        <p className="text-xs text-neutral-700 text-center">
          © {new Date().getFullYear()} Paramaet Kittirat. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
