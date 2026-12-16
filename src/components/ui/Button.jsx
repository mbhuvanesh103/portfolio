const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-400'

const variants = {
  primary:
    'bg-copper-500 text-ink-950 shadow-copper hover:bg-copper-400 hover:shadow-[0_18px_40px_-14px_rgba(242,106,33,0.7)]',
  ghost:
    'border border-white/12 bg-white/[0.03] text-bone-50 hover:border-copper-500/45 hover:bg-copper-500/[0.07]',
}

const sizes = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-12 px-5 text-sm',
}

export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon = null,
  iconRight: IconRight = null,
  external = false,
  className = '',
  ...rest
}) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...externalProps}
      {...rest}
    >
      {Icon ? (
        <Icon aria-hidden="true" className="size-4 shrink-0" />
      ) : null}
      <span>{children}</span>
      {IconRight ? (
        <IconRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  )
}
