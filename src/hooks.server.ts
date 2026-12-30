import type { Handle, HandleServerError } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	return await resolve(event);
};

export const handleError: HandleServerError = ({ error }) => {
	console.error('Server error:', error);
	return {
		message: 'An unexpected error occurred. Please try again later.',
		code:
			typeof error === 'object' && error !== null && 'code' in error && error.code
				? error.code
				: 'UNKNOWN'
	};
};
