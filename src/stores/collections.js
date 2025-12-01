import { writable } from 'svelte/store';

export const collectionsStore = writable([]);
export const selectedCollection = writable(null);
