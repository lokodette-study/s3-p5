import type { ReactNode } from "react";

interface ControlGroupProps {
  title: string;
  description: string;
  children: ReactNode; // Det der står inde mellem <ControlGroup> ... </ControlGroup>
}

// En gruppe af indstillinger med overskrift og en kort forklaring
export function ControlGroup({ title, description, children }: ControlGroupProps) {
  return (
    <section className="control-group">
      <header className="control-group__header">
        <h2 className="control-group__title">{title}</h2>
        <p className="control-group__description">{description}</p>
      </header>
      <div className="control-group__body">{children}</div>
    </section>
  );
}
