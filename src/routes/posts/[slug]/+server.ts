import { LEGACY_SLUGS, loadPosts } from '$lib/services/postService';
import { error, redirect } from '@sveltejs/kit';

// Posts used to live at `/posts/<slug>`, partly with German slugs. Send old links to the
// canonical `/posts/<year>/<month>/<slug>` URL.
export const GET = async ({ params }) => {
	const slug = LEGACY_SLUGS[params.slug] ?? params.slug;
	const post = (await loadPosts()).find((p) => p.slug === slug);
	if (!post) {
		error(404, 'Not found');
	}
	redirect(301, post.href);
};
