"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
/** Browser-created record URLs use a normal navigation to resolve their query on static hosts. */
export default function EntityLink(
  props: ComponentProps<"a"> & { href: string },
) {
  return props.href.includes("?id=") || props.href.includes("?enquiry=") ? (
    <a {...props} />
  ) : (
    <NextLink {...props} />
  );
}
