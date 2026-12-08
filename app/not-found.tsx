import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="label">404</p>
      <h1 className="display-section mt-4">PAGE NOT FOUND.</h1>
      <Link href="/" className="text-link mt-8">
        RETURN HOME
      </Link>
    </div>
  );
}
