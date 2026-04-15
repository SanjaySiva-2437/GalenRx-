export function getExpiryStatus(expiryDate: string) {
  const today = new Date();
  const expiry = new Date(expiryDate);

  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(
    diffTime / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) {
    return {
      status: "Expired",
      color: "bg-red-500",
      daysLeft: diffDays,
    };
  }

  if (diffDays <= 30) {
    return {
      status: "30 Day Warning",
      color: "bg-orange-500",
      daysLeft: diffDays,
    };
  }

  if (diffDays <= 60) {
    return {
      status: "60 Day Warning",
      color: "bg-yellow-500",
      daysLeft: diffDays,
    };
  }

  return {
    status: "Healthy",
    color: "bg-green-500",
    daysLeft: diffDays,
  };
}