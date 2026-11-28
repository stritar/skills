import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

// A small status pill with the same icon + label anatomy as Button: the root's
// padding insets the icon, the label box's padding insets the text, and there
// is no gap. The label box is rendered with or without an icon, so the text
// never moves. Both numbers are tokens (--badge-padding-inline,
// --badge-label-padding-inline) so a caller can rescale them together.
// Text inset 8px: icon at 4, text 4 further in.
export function Badge({
  icon,
  className,
  children,
  ...props
}: ComponentProps<'span'> & { icon?: ReactNode }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-flex h-5 shrink-0 items-center gap-0 rounded-full text-xs font-medium whitespace-nowrap',
        'bg-primary/10 text-primary',
        '[--badge-label-padding-inline:4px] [--badge-padding-inline:4px] px-(--badge-padding-inline)',
        '[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0',
        className,
      )}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className="flex shrink-0">
          {icon}
        </span>
      ) : null}
      <span data-slot="label" className="px-(--badge-label-padding-inline)">
        {children}
      </span>
    </span>
  );
}
