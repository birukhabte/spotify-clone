"use server";

import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const CreatePlaylist = async (
  name: string,
  forderId: string,
  imageUrl: string,
  audio?: string
) => {
  const user = await currentUser();

  if (!user) {
    return redirect("/sign-up");
  }

  try {
    const newPlaylist = await db.playlist.create({
      data: {
        userId: user?.id,
        folderId: forderId,
        name: name,
        audio: audio ? [audio] : [],
        imageUrl: imageUrl,
      },
    });
    revalidatePath("/", "layout");
    return newPlaylist;
  } catch (error) {
    console.log(error);
  }
};
// Updated on 2023-08-01 14:48:00
// Updated on 2023-08-11 09:53:00
// Updated on 2023-08-20 23:04:00
