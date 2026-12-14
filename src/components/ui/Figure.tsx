interface Props {
  src: string;
  alt: string;
  ratio?: 'wide' | 'tall' | 'square' | 'portrait';
  caption?: string;
  className?: string;
  eager?: boolean;
}

export function Figure({ src, alt, ratio = 'wide', caption, className = '', eager = false }: Props) {
  return (
    <figure className={`figure figure--${ratio} ${className}`.trim()}>
      <div className="figure__frame" data-image-reveal>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'eager'}
          decoding="async"
          fetchPriority={eager ? 'high' : 'auto'}
        />
      </div>
      {caption && <figcaption className="figure__caption">{caption}</figcaption>}
    </figure>
  );
}
