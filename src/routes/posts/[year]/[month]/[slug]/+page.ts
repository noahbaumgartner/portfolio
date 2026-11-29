import { loadPosts, postHref, toPostDTO } from '$lib/services/postService';
import { error, redirect } from '@sveltejs/kit';

export const load = async ({ params }) => {
	let page;
	try {
		page = await import(`../../../../../content/posts/${params.slug}.md`);
	} catch (err) {
		console.error(err);
		error(404, 'Not found');
	}

	const { metadata } = page;
	const canonical = postHref(params.slug, metadata.year, metadata.month);
	if (canonical !== `/posts/${params.year}/${params.month}/${params.slug}`) {
		redirect(301, canonical);
	}

	const post = toPostDTO(params.slug, metadata);
	const posts = await loadPosts();
	const index = posts.findIndex((p) => p.slug === params.slug);
	const previous = index > 0 ? posts[index - 1] : undefined;
	const next = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

	return { post, Content: page.default, previous, next };
};
