"use client";

import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";

/**
 * Renders Strapi Blocks (Rich Text) content. Client component (the renderer
 * needs the client). Element components are mapped to inherit the site's type
 * scale / fonts rather than the renderer's defaults.
 *
 * `bare` (default false): when true, drops the outer `<section><div className="container">`
 * wrapper and renders just the blocks — use this when embedding rich text inside
 * another layout (e.g. a compact card) where the section padding would blow it out.
 */
export function RichText({ content, bare = false }: { content: BlocksContent; bare?: boolean }) {
    if (!content) return null;

    const rendered = (
        <BlocksRenderer
            content={content}
            blocks={{
                paragraph: ({ children }) => <p className="mb-4 leading-relaxed text-neutral-700">{children}</p>,
                heading: ({ children, level }) => {
                    const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
                    return <Tag className="mb-4 mt-8 font-semibold tracking-tight">{children}</Tag>;
                },
                link: ({ children, url }) => {
                    const external = /^https?:\/\//i.test(url) && !url.includes("localhost");
                    return (
                        <a href={url} className="underline underline-offset-2 hover:opacity-70" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                            {children}
                        </a>
                    );
                },
                list: ({ children, format }) => (format === "ordered" ? <ol className="mb-4 list-decimal pl-6">{children}</ol> : <ul className="mb-4 list-disc pl-6">{children}</ul>),
                "list-item": ({ children }) => <li className="mb-1">{children}</li>,
                quote: ({ children }) => <blockquote className="my-6 border-l-2 pl-4 italic text-neutral-600">{children}</blockquote>,
            }}
        />
    );

    if (bare) return rendered;

    return (
        <section className="">
            <div className="container">{rendered}</div>
        </section>
    );
}
