export type arg = {
  text: string;
  description?: string | number;
  action: () => void;
  type: "primary" | "secondary";
};
