import { IconName } from "../../../components/Icon";

export type DifficultyOption = {
  name: string;
  icon: IconName;
  subText: string;
  id: number;
};

export function getDifficultyOptions(): DifficultyOption[] {
  return [
    {
      name: "Débutant",
      icon: "debutant",
      subText: "Pour bien commencer",
      id: 1,
    },
    {
      name: "Intermédiaire",
      icon: "intermediaire",
      subText: "Tu as les bases",
      id: 2,
    },
    {
      name: "Confirmé",
      icon: "confirme",
      subText: "Pousse tes limites",
      id: 3,
    },
  ];
}
