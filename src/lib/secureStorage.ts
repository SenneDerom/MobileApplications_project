import {Platform} from "react-native";
import * as SecureStore from "expo-secure-store";

// Storage for the Supabase session (access and refresh token).
// On iOS and Android the tokens go into the Keychain / Keystore via expo-secure-store.
// SecureStore warns above 2048 bytes per value and a Supabase session is bigger,
// so the value is split into chunks. On web, SecureStore does not exist: there the
// session goes into localStorage.

const CHUNK_SIZE = 1800;

function chunkCountKey(key: string): string {
    return `${key}.chunks`;
}

function chunkKey(key: string, index: number): string {
    return `${key}.${index}`;
}

async function getChunkCount(key: string): Promise<number> {
    const count = await SecureStore.getItemAsync(chunkCountKey(key));
    return count === null ? 0 : Number(count);
}

async function removeChunks(key: string, from: number, to: number): Promise<void> {
    for (let i = from; i < to; i++) {
        await SecureStore.deleteItemAsync(chunkKey(key, i));
    }
}

const nativeStorage = {
    async getItem(key: string): Promise<string | null> {
        const count = await getChunkCount(key);
        if (count === 0) return null;

        let value = "";
        for (let i = 0; i < count; i++) {
            const chunk = await SecureStore.getItemAsync(chunkKey(key, i));
            if (chunk === null) return null;
            value += chunk;
        }
        return value;
    },

    async setItem(key: string, value: string): Promise<void> {
        const oldCount = await getChunkCount(key);
        const count = Math.max(1, Math.ceil(value.length / CHUNK_SIZE));

        for (let i = 0; i < count; i++) {
            await SecureStore.setItemAsync(chunkKey(key, i), value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE));
        }
        await SecureStore.setItemAsync(chunkCountKey(key), String(count));
        await removeChunks(key, count, oldCount);
    },

    async removeItem(key: string): Promise<void> {
        const count = await getChunkCount(key);
        await removeChunks(key, 0, count);
        await SecureStore.deleteItemAsync(chunkCountKey(key));
    },
};

// The static web build renders pages in Node, where window does not exist.
const hasWindow = typeof window !== "undefined";

const webStorage = {
    async getItem(key: string): Promise<string | null> {
        return hasWindow ? window.localStorage.getItem(key) : null;
    },
    async setItem(key: string, value: string): Promise<void> {
        if (hasWindow) window.localStorage.setItem(key, value);
    },
    async removeItem(key: string): Promise<void> {
        if (hasWindow) window.localStorage.removeItem(key);
    },
};

export const secureStorage = Platform.OS === "web" ? webStorage : nativeStorage;
