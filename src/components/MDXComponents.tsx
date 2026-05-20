import Image from "next/image";

export const MDXComponents = {
  img: (props: any) => (
    <Image
      {...props}
      width={1200}
      height={700}
      alt={props.alt || "Blog Image"}
      data-testid="optimized-image"
      className="rounded-xl my-6"
    />
  ),

  pre: (props: any) => (
    <pre
      data-testid="code-block"
      className="overflow-x-auto rounded-lg p-4 bg-black text-white my-6"
      {...props}
    />
  ),
};