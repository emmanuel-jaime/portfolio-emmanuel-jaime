export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("es-AR", { month: "short", year: "numeric" }).format(new Date(date));
