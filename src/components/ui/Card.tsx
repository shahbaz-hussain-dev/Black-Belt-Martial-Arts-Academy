import Image from "next/image";

type CardProps = {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  children?: React.ReactNode;
};

export default function Card({
  title,
  description,
  imageSrc,
  imageAlt = "",
  children,
}: CardProps) {
  return (
    <article className="flex h-full flex-col rounded-md bg-white p-6 shadow-md transition-all duration-normal hover:-translate-y-1 hover:shadow-lg">
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={640}
          height={360}
          className="mb-4 w-full rounded-md object-cover"
        />
      )}
      <h3 className="mb-2 text-primary-black">{title}</h3>
      <p className="text-sm text-neutral-mediumGray">{description}</p>
      {children && <div className="mt-4">{children}</div>}
    </article>
  );
}
