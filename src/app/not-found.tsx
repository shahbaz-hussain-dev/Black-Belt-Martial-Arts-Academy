import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-16 text-center">
      <Container>
        <p className="mb-2 font-heading text-6xl font-bold text-primary-red">404</p>
        <h1 className="mb-4 text-primary-black">Page not found</h1>
        <p className="mx-auto mb-8 max-w-md text-neutral-mediumGray">
          The page you are looking for does not exist. Head back to the home page to find classes and free trial details.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent-greenDark px-6 font-semibold text-white hover:bg-accent-greenDarkHover"
        >
          Back to home
        </Link>
      </Container>
    </section>
  );
}
