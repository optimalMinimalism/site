import { fail } from '@sveltejs/kit';
// import { desc, eq, sql, count, and } from 'drizzle-orm';
import { command, form, getRequestEvent, query } from '$app/server';

// import { db } from '$lib/server/db';
// import * as table from '$lib/server/db/schema';

// Database is not configured - guest book is disabled
export const getGuestsBook = query(async () => {
	const { locals } = getRequestEvent();
	return { user: locals.user, guestBooks: [] };
});

export const insertGuestBook = form('unchecked', async ({ content }: { content: string }) => {
	return fail(503, { error: 'Guest book is not available. Database is not configured.' });
});

export const toggleLikeGuestBook = command('unchecked', async (guestBookId: number) => {
	// Disabled
});

export const deleteGuestBook = command('unchecked', async (guestBookId: number) => {
	// Disabled
});
