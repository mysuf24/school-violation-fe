import { PropsWithChildren } from "react";
import { Flex, Spinner, Text } from "@/components/ui";

export type LabeledProps = {
  required?: boolean;
  label?: string;
  className?: string;
  error?: boolean;
  showError?: boolean;
  isLoading?: boolean;
};

export function Labeled({
  children,
  label = "",
  required = false,
  error = false,
  isLoading = false,
  className,
}: PropsWithChildren<LabeledProps>) {
  const labelClass =
    (error ? "text-red-600" : "text-neutral-700") + " font-semibold";

  return (
    <Flex direction="col" gap="2" className={className}>
      <Text className={labelClass}>
        <span className="inline-flex items-center gap-1">
          {label}
          {required && <span className="text-red-600">*</span>}
          {isLoading && <Spinner size="sm" />}
        </span>
      </Text>
      {children}
    </Flex>
  );
}

Labeled.displayName = "Labeled";
