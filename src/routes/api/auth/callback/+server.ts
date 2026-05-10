import { github } from '$lib/server/oauth';
// import { createUser, getUserFromGitHubId } from '$lib/server/db/user';
// import { createSession, generateSessionToken, setSessionTokenCookie } from '$lib/server/db/session';

import type { OAuth2Tokens } from 'arctic';
import type { RequestEvent } from './$types';

const GITHUB_USER_API_URL = 'https://api.github.com/user';

export async function GET(event: RequestEvent): Promise<Response> {
	// Database is not configured, auth endpoint is disabled
	return createErrorResponse('Authentication is not available. Database is not configured.', 503);
}

/**
 * Fetches data from a GitHub API endpoint using an access token.
 */
async function fetchGitHubApi<T = unknown>(url: string, accessToken: string): Promise<T | null> {
	try {
		const request = new Request(url);
		request.headers.set('Authorization', `Bearer ${accessToken}`);
		const response = await fetch(request);

		if (!response.ok) {
			console.error(`GitHub API request failed (${response.status}): ${url}`);
			return null;
		}

		return (await response.json()) as T;
	} catch (error) {
		console.error(`Error fetching GitHub API (${url}):`, error);
		return null;
	}
}

/**
 * Creates a standard error response.
 */
function createErrorResponse(message: string, status: number = 400) {
	console.error(`OAuth Error (${status}): ${message}`);
	return new Response(message, { status });
}

/**
 * Handles successful login/signup: creates session, sets cookie, returns redirect.
 */
async function handleSuccessfulLogin(event: RequestEvent, userId: number) {
	const sessionToken = generateSessionToken();
	const session = await createSession(sessionToken, userId);
	setSessionTokenCookie(event, sessionToken, session.expiresAt);
	return new Response(null, { status: 302, headers: { Location: '/guest-book' } });
}
