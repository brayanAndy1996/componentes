/** Une clases e ignora las vacías: cx("a", activo && "b") */
export const cx = (...clases: unknown[]) => clases.filter((c) => typeof c === "string" && c).join(" ");
