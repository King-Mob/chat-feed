import { useState, useEffect } from "react";
import { getSync, joinRoom, getImage } from "./matrixRequests";
import { type user, type MatrixEvent } from "./types";

export default function Feed({ user }: { user: user }) {
    const [imageSrc, setImageSrc] = useState("");

    async function sync(batch = null) {
        const result: any = await getSync(user.access_token, batch);

        console.log(result)

        if (result.rooms && result.rooms.invite) {
            for (const roomId in result.rooms.invite) {
                joinRoom(user.access_token, roomId);
            }
        }

        if (result.rooms && result.rooms.join) {
            for (const roomId in result.rooms.join) {
                const room = result.rooms.join[roomId];
                const timeline: MatrixEvent[] = room.timeline.events;
                timeline.forEach(async event => {
                    console.log(event)
                }
                )
            }
        }

        sync(result.next_batch);
    }

    useEffect(() => {
        sync();
    }, [])

    async function loadImage(url: string) {
        const pictureResponse = await getImage(user.access_token, url.replace("mxc://", ""));
        const pictureResult = await pictureResponse.blob();
        const imageUrl = window.URL.createObjectURL(pictureResult);
        setImageSrc(imageUrl);
    }

    return <div>

    </div>
}