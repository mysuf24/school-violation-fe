










export const phoneNumberFormat = (rawPhoneNumber: string) => {
  const digits = rawPhoneNumber.replace(/\D/g, "");

  if (digits.length <= 2) {
    return `+${digits}`;
  }

  const countryCode = digits.slice(0, 2);
  const rest = digits.slice(2);

  const parts = [];
  for (let i = 0; i < rest.length; i += 4) {
    parts.push(rest.slice(i, i + 4));
  }

  return `+${countryCode} ${parts.join("-")}`;
};

export const formatNPWP = (input: string) => {
  return input.replace(
    /^(\d{2})(\d{3})(\d{3})(\d)(\d{3})(\d{3})$/,
    "$1.$2.$3.$4-$5.$6",
  );
};

export const formatPhoneNumber = (input: string) => {
  return input.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "+$1 $2 $3 $4");
};

export const formatNumberOnly = (input: string) => {
  return input.replaceAll(/[^\d]/g, "");
};

export const isValidUrl = (value: string) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};
