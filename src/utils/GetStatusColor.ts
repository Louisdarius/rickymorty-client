export function getCharacterStatusColor(status: string) {
  switch (status) {
    case "Alive":
      return "#52EDC8";
    case "Dead":
      return "#FC5C65";
    default:
      return "#F7B731";
  }
}
