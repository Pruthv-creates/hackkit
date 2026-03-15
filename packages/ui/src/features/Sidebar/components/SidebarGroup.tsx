import React from 'react';
import { cn } from '../../../utils/cn';

interface SidebarGroupProps {
  label: string;
  children: React.ReactNode;
  isCollapsed?: boolean;
}

export const SidebarGroup: React.FC<SidebarGroupProps> = ({ label, children, isCollapsed }) => {
  return (
    <div className="mb-4 flex flex-col gap-1 w-full">
      {!isCollapsed ? (
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis">
          {label}
        </div>
      ) : (
        <div className="mx-auto my-2 h-px w-8 bg-border" aria-hidden="true" />
      )}
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { isCollapsed } as any);
        }
        return child;
      })}
    </div>
  );
};
