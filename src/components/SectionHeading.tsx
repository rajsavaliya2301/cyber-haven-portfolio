import { DecryptText } from "@/components/motion/DecryptText";

export const SectionHeading = ({
  index,
  label,
  title,
  subtitle,
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}) => (
  <div className="mb-12">
    <div className="flex items-center gap-4">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        {`${index} // ${label}`}
      </p>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
    <DecryptText
      as="h2"
      text={title}
      className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl"
    />
    {subtitle && <p className="mt-4 max-w-2xl text-muted-foreground">{subtitle}</p>}
  </div>
);
