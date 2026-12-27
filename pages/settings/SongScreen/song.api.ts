import { SoundName } from "../../../shared/types";

export interface ChangeSoundResponse {
  result: boolean;
  soundUpdated?: SoundName;
}

export async function changeSoundApi(
  token: string,
  newSound: SoundName,
): Promise<ChangeSoundResponse> {
  const response = await fetch(
    `${process.env.EXPO_PUBLIC_SERVER_IP}/users/changeSound`,
    {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ token, newSound }),
    },
  );
  return response.json();
}
