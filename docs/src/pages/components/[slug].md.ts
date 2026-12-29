import type { APIRoute, GetStaticPaths } from "astro";
import { componentDocs } from "../../content";
import type { ComponentDoc } from "../../content/types";
import { toMarkdown } from "../../lib/markdown";

export const getStaticPaths = (() =>
  componentDocs.map((doc) => ({
    params: { slug: doc.slug },
    props: { doc },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ doc: ComponentDoc }> = ({ props }) =>
  new Response(toMarkdown(props.doc), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
