"use client";
import React from "react";
import styles from "./EditorJsRenderer.module.css";
import Image from "next/image";
import DOMPurify from "dompurify";
// Hapus 'import Image from "next/image"' jika tidak digunakan di renderer ini,
// atau pastikan Anda punya renderer yang menggunakannya.

const sanitize = (html) => {
  if (!html) return "";
  // Cek jika sedang berjalan di browser (Client-side)
  if (typeof window !== "undefined") {
    return DOMPurify.sanitize(html);
  }
  // Fallback saat prerendering di server
  return html;
};

const renderListItems = (items, listStyle) => {
  const Tag = listStyle === "ordered" ? "ol" : "ul";

  return (
    <Tag className={styles.list}>
      {items.map((item, index) => (
        <li key={index}>
          <span
            dangerouslySetInnerHTML={{
              __html: sanitize(item.content),
            }}
          />

          {item.items &&
            item.items.length > 0 &&
            renderListItems(item.items, listStyle)}
        </li>
      ))}
    </Tag>
  );
};

const blockRenderers = {
  header: (block) => {
    const level = block.data.level;
    const cleanText = sanitize(block.data.text);
    const Tag = `h${level}`;
    return (
      <Tag
        className={styles.header}
        dangerouslySetInnerHTML={{ __html: cleanText }}
      />
    );
  },

  paragraph: (block) => {
    const cleanText = sanitize(block.data.text);
    return (
      <p
        className={styles.paragraph}
        dangerouslySetInnerHTML={{ __html: cleanText }}
      />
    );
  },

  list: (block) => {
    return renderListItems(block.data.items, block.data.style);
  },

  image: (block) => {
    const { url, caption } = block.data.file;
    const classNames = [
      styles.image,
      block.data.withBorder ? styles["image--bordered"] : "",
      block.data.stretched ? styles["image--stretched"] : "",
      block.data.withBackground ? styles["image--withBackground"] : "",
    ]
      .join(" ")
      .trim();

    return (
      <figure className={classNames}>
        <Image
          src={url}
          width={1000}
          height={1000}
          alt={caption || "Gambar dari konten"}
        />
        {caption && (
          <figcaption dangerouslySetInnerHTML={{ __html: sanitize(caption) }} />
        )}
      </figure>
    );
  },

  quote: (block) => {
    const cleanText = sanitize(block.data.text);
    const cleanCaption = sanitize(block.data.caption);
    return (
      <blockquote className={styles.quote}>
        <p dangerouslySetInnerHTML={{ __html: cleanText }} />
        {cleanCaption && (
          <footer dangerouslySetInnerHTML={{ __html: cleanCaption }} />
        )}
      </blockquote>
    );
  },

  table: (block) => {
    const { withHeadings, content } = block.data;
    const head = withHeadings ? content[0] : null;
    const body = withHeadings ? content.slice(1) : content;

    return (
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          {head && (
            <thead>
              <tr>
                {head.map((cell, index) => (
                  <th
                    key={index}
                    dangerouslySetInnerHTML={{
                      __html: sanitize(cell),
                    }}
                  />
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {body.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    dangerouslySetInnerHTML={{
                      __html: sanitize(cell),
                    }}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },

  embed: (block) => {
    const { service, source, embed, width, height, caption } = block.data;
    return (
      <figure className={styles.embed}>
        <div className={styles.embedWrapper}>
          <iframe
            src={embed}
            width={width}
            height={height}
            title={`Embed ${service}: ${source}`}
            allowFullScreen
          />
        </div>
        {caption && (
          <figcaption dangerouslySetInnerHTML={{ __html: sanitize(caption) }} />
        )}
      </figure>
    );
  },
};

const EditorJsRenderer = ({ data }) => {
  if (!data || !Array.isArray(data.blocks)) {
    return null;
  }

  return (
    <div className={styles.editorContainer}>
      {data.blocks.map((block) => {
        const renderer = blockRenderers[block.type];
        if (renderer) {
          return (
            <React.Fragment key={block.id}>{renderer(block)}</React.Fragment>
          );
        }
        console.warn(
          `Renderer untuk tipe block "${block.type}" tidak ditemukan.`,
        );
        return null;
      })}
    </div>
  );
};

export default EditorJsRenderer;
