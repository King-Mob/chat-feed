const { VITE_HOMESERVER, VITE_REGISTRATION_TOKEN } = import.meta.env;

export const getSync = async (access_token: string, batch: string | null) => {
    const syncResponse = await fetch(`${VITE_HOMESERVER}/_matrix/client/v3/sync?timeout=30000${batch ? `&since=${batch}` : ""}`, {
        headers: {
            Authorization: `Bearer ${access_token}`,
        },
    })
    const syncResult = await syncResponse.json();

    return syncResult;
}

export const postLogin = async (username: string, password: string) => {
    const loginResponse = await fetch(`${VITE_HOMESERVER}/_matrix/client/v3/login`, {
        method: "POST",
        body: JSON.stringify({
            type: "m.login.password",
            identifier: {
                type: "m.id.user",
                user: username,
            },
            password: password,
        }),
    });
    const loginResult = await loginResponse.json();
    return loginResult;
};

export const getUsernameAvailable = async (username: string) => {
    const availableResponse = await fetch(
        `${VITE_HOMESERVER}/_matrix/client/v3/register/available?username=${username}`
    );

    const availableResult = await availableResponse.json();
    return availableResult;
};

export const postRegister = async (username: string, password: string) => {
    const sessionResponse = await fetch(`${VITE_HOMESERVER}/_matrix/client/v3/register?kind=user`, {
        method: "POST",
        body: JSON.stringify({}),
    });
    const sessionResult = await sessionResponse.json();

    await fetch(`${VITE_HOMESERVER}/_matrix/client/v3/register?kind=user`, {
        method: "POST",
        body: JSON.stringify({
            auth: {
                type: "m.login.registration_token",
                token: VITE_REGISTRATION_TOKEN,
                session: sessionResult.session,
            },
        }),
    });

    const dummyResponse = await fetch(`${VITE_HOMESERVER}/_matrix/client/v3/register?kind=user`, {
        method: "POST",
        body: JSON.stringify({
            device_id: "web-client" + Math.random(),
            initial_device_display_name: "Booking website",
            password: password,
            username: username,
            auth: {
                type: "m.login.dummy",
                session: sessionResult.session,
            },
        }),
    });
    const dummyResult = await dummyResponse.json();
    return dummyResult;
};

export const joinRoom = async (access_token: string, roomId: string) => {
    return fetch(
        `${VITE_HOMESERVER}/_matrix/client/v3/rooms/${roomId}/join`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        }
    );
}

export const getImage = async (access_token: string, mxc: string) => {
    return fetch(`${VITE_HOMESERVER}/_matrix/client/v1/media/download/${mxc}`, {
        headers: {
            Authorization: `Bearer ${access_token}`,
        },
    });
};

// send read event

// send message

